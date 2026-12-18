/**
 * Where the Home sigil sits and how big it is, for a window of vw x vh.
 * travel-sigil.tsx uses it to place the sigil and intro.tsx to draw the rings in the same spot.
 * The matching text positions are .hero-pos in globals.css.
 */
export function homeFit(vw: number, vh: number) {
  const base = Math.min(vw * 1.3, vh * 1.25);
  // Phones (the page is 640 wide there) and narrow windows: logo and sigil high up, name and button below.
  if (vw < 768 && vh >= 500) {
    return { base, stacked: true, scale: Math.min(0.85, (1.3 * vw) / (1.2 * base)), y: -vh * 0.14 };
  }
  // Wide screens: the name sits below the sigil. Shrink the sigil just enough that its orbits stop above it.
  if (vw >= 768 && vh >= 600) {
    const reach = 383 * (base / 1350); // lowest point of the orbits below the middle, at scale 1
    const gap = vh * 0.37 - 65; // from the middle of the sigil to just above the name
    return { base, stacked: true, scale: Math.min(1, Math.max(0.55, gap / reach)), y: -vh * 0.17 };
  }
  // Short windows keep the old stacked layout with the sigil in the middle.
  return { base, stacked: false, scale: 1, y: 0 };
}
