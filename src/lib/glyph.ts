/**
 * Path generators for the XPR formula glyph language.
 * Every function is pure and rounds to 2 decimals, so server and client
 * render the same markup.
 *
 * Angles are in degrees. 0 is straight up, positive is clockwise.
 */

const f = (n: number) => Number(n.toFixed(2));

export function pt(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))];
}

/** Full circle as a path, so it can be drawn with pathLength. Starts at the top. */
export function circlePath(cx: number, cy: number, r: number): string {
  return `M${cx} ${f(cy - r)}A${r} ${r} 0 1 1 ${cx - 0.01} ${f(cy - r)}`;
}

/** Arc between two angles. */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const [x0, y0] = pt(cx, cy, r, a0);
  const [x1, y1] = pt(cx, cy, r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `M${x0} ${y0}A${r} ${r} 0 ${large} ${sweep} ${x1} ${y1}`;
}

/** Tick scale. Ticks point inward from radius r. Every `majorEvery` tick is longer. */
export function tickPath(
  cx: number,
  cy: number,
  r: number,
  count: number,
  len: number,
  majorEvery = 0,
  majorLen = len * 2.2,
): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const deg = (360 / count) * i;
    const l = majorEvery && i % majorEvery === 0 ? majorLen : len;
    const [x0, y0] = pt(cx, cy, r, deg);
    const [x1, y1] = pt(cx, cy, r - l, deg);
    d += `M${x0} ${y0}L${x1} ${y1}`;
  }
  return d;
}

/** Gear outline. Pitch radius r, tooth depth `depth`, teeth outward and inward. */
export function gearPath(cx: number, cy: number, r: number, teeth: number, depth: number): string {
  const step = 360 / teeth;
  const hi = r + depth / 2;
  const lo = r - depth / 2;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const c = step * i;
    const pts = [
      pt(cx, cy, lo, c - step * 0.3),
      pt(cx, cy, hi, c - step * 0.17),
      pt(cx, cy, hi, c + step * 0.17),
      pt(cx, cy, lo, c + step * 0.3),
    ];
    d += (i === 0 ? "M" : "L") + pts.map((p) => p.join(" ")).join("L");
  }
  return d + "Z";
}

/** Naga line: a wave that rides around a ring. */
export function wavePath(
  cx: number,
  cy: number,
  r: number,
  amp: number,
  lobes: number,
  steps = 240,
): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const deg = (360 / steps) * i;
    const rr = r + amp * Math.sin((deg * Math.PI * lobes) / 180);
    const [x, y] = pt(cx, cy, rr, deg);
    d += (i === 0 ? "M" : "L") + x + " " + y;
  }
  return d + "Z";
}

/** Lotus petals around a ring. Each petal is a pointed leaf aimed outward. */
export function lotusPath(
  cx: number,
  cy: number,
  r: number,
  count: number,
  length: number,
  width: number,
): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const deg = (360 / count) * i;
    const base = pt(cx, cy, r, deg);
    const tip = pt(cx, cy, r + length, deg);
    const left = pt(cx, cy, r + length * 0.45, deg - (width / r) * (180 / Math.PI));
    const right = pt(cx, cy, r + length * 0.45, deg + (width / r) * (180 / Math.PI));
    d += `M${base[0]} ${base[1]}Q${left[0]} ${left[1]} ${tip[0]} ${tip[1]}Q${right[0]} ${right[1]} ${base[0]} ${base[1]}`;
  }
  return d;
}

/** Chain of small diamonds on a ring. Lai Thai lattice cut as a single line. */
export function diamondRing(cx: number, cy: number, r: number, count: number, size: number): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const deg = (360 / count) * i;
    const o = pt(cx, cy, r + size, deg);
    const inn = pt(cx, cy, r - size, deg);
    const half = (size / r) * (180 / Math.PI);
    const a = pt(cx, cy, r, deg - half * 1.3);
    const b = pt(cx, cy, r, deg + half * 1.3);
    d += `M${o[0]} ${o[1]}L${b[0]} ${b[1]}L${inn[0]} ${inn[1]}L${a[0]} ${a[1]}Z`;
  }
  return d;
}

/** Short radial dashes, like furnace vents. */
export function ventPath(
  cx: number,
  cy: number,
  r: number,
  count: number,
  len: number,
): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const deg = (360 / count) * i + 360 / count / 2;
    const [x0, y0] = pt(cx, cy, r, deg);
    const [x1, y1] = pt(cx, cy, r - len, deg);
    d += `M${x0} ${y0}L${x1} ${y1}`;
  }
  return d;
}

/** Crosshair marks at the four cardinal points of a ring. */
export function crossMarks(cx: number, cy: number, r: number, inner: number, outer: number): string {
  let d = "";
  for (const deg of [0, 90, 180, 270]) {
    const [x0, y0] = pt(cx, cy, r - inner, deg);
    const [x1, y1] = pt(cx, cy, r + outer, deg);
    d += `M${x0} ${y0}L${x1} ${y1}`;
  }
  return d;
}

/** Calipers: short bracket arcs hugging a ring at the given angles. */
export function caliperArcs(cx: number, cy: number, r: number, centers: number[], span: number): string {
  return centers.map((c) => arcPath(cx, cy, r, c - span / 2, c + span / 2)).join("");
}

/** Triangle node that points outward, taken from the play-triangle in the XPR logo. */
export function nodeTriangle(cx: number, cy: number, r: number, deg: number, size: number): string {
  const tip = pt(cx, cy, r + size, deg);
  const l = pt(cx, cy, r - size * 0.4, deg - (size / r) * 55);
  const rr = pt(cx, cy, r - size * 0.4, deg + (size / r) * 55);
  return `M${tip[0]} ${tip[1]}L${rr[0]} ${rr[1]}L${l[0]} ${l[1]}Z`;
}

/** Diamond (square turned 45 degrees). Vertices sit at 0, 90, 180 and 270 degrees. */
export function diamondPath(cx: number, cy: number, r: number): string {
  return `M${cx} ${f(cy - r)}L${f(cx + r)} ${cy}L${cx} ${f(cy + r)}L${f(cx - r)} ${cy}Z`;
}

/** Straight axes from radius r0 to r1 at evenly spaced angles. */
export function axisLines(cx: number, cy: number, r0: number, r1: number, count: number, offset = 0): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const deg = (360 / count) * i + offset;
    const [x0, y0] = pt(cx, cy, r0, deg);
    const [x1, y1] = pt(cx, cy, r1, deg);
    d += `M${x0} ${y0}L${x1} ${y1}`;
  }
  return d;
}

/** Small filled diamonds at the given points. */
export function diamondDots(points: [number, number][], size: number): string {
  return points
    .map(([x, y]) => `M${x} ${f(y - size)}L${f(x + size)} ${y}L${x} ${f(y + size)}L${f(x - size)} ${y}Z`)
    .join("");
}
