# XPR Group Corporation™ website

Theme: **The XPR Formula.** Magic run like engineering: one grid of axes, nested diamonds, a ring and a Thai lotus ring.
Palette: black, violet, white and gold. Nothing else.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion.
Static export. No backend, no paid services.

## See it on your computer

You need Node.js 18.18 or newer. Get it at https://nodejs.org (choose the LTS version).

Open a terminal in this folder, then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser. Press Ctrl+C in the terminal to stop.

The intro plays on every page load. Press Esc or Skip to jump past it.

## Build the final static site

```bash
npm run build
npm start
```

`npm run build` writes plain HTML, JS and CSS to `out/`. `npm start` serves that folder at http://localhost:3000.

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Leave the defaults. Vercel detects Next.js. `vercel.json` already sets the output folder and headers.
4. Optional: add the env var `NEXT_PUBLIC_SITE_URL` with your final domain, for example `https://xpr.example`. It fills the canonical and Open Graph URLs.
5. Click **Deploy**.

Or with the CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

## Edit copy and links

Everything the visitor reads, and every link, lives in one file: `src/content.ts`.
Keep each line at 12 words or fewer.

- `story.values` and `story.steps` hold the Our Story slide. `join.links` holds the link buttons.
- The "Problem" line on each tool card is drafted copy. Check it.

## Assets

Only the logo is used, copied from `XPR All Pictures` and optimized.

| File | Source | Use |
| --- | --- | --- |
| `public/assets/xpr-logo.webp` | `logo1 alt.png` | Logo corner, hero, intro, node map |
| `dev-network.webp`, `mark-gear.webp`, `motto.webp` | your XPR picture folder | Product cards, story slide |
| `sky-a.webp`, `sky-b.webp` | `NEW XPR BG 1.png`, `2.png` | Game placeholders |
| `public/assets/xpr-logo-512.png` | `logo1 alt.png` | Spare 512px PNG |
| `src/app/icon.png` | `logo1 alt.png` | Favicon |
| `public/og.png` | Built from the logo | Open Graph image (1200×630). Replace it with a final design if you like. |

The logo is only cropped and resized. Its colors are not changed. It always sits on the near-black background.
The rings and diamonds are drawn in code from `src/lib/glyph.ts`.

## The design language

- **One grid.** The sigil is built from 8 axes, one ring, one lotus ring and three nested diamonds. Nothing is random. Every shape sits on the same grid.
- **Palette.** Near-black base, white text and lines, gold for structure, violet for emphasis and glow, light lilac for active states.
- **Modules.** Every section has a label: `MOD-01`, name, status, version.
- **Three phases.** Exotic is the gold Thai lotus ring. Passionate is the violet middle diamond. Revolutionize is the inner diamond and nodes, locked in place.
- **Flat cards.** One thin line, no ornaments.
- **Background.** Solid near-black. The sigil moves with the slides.
- **Seal-style line draw.** The intro and the sigil take the line behavior of the seal animation: faint ghost lines, then a white line sweeps in with a violet glow and settles into its colour. The seal artwork itself is not used.

## What is where

| Path | What it is |
| --- | --- |
| `src/content.ts` | All copy and links |
| `src/lib/glyph.ts` | Path generators: ticks, gears, lotus, naga wave, lattice, calipers |
| `src/components/formula.tsx` | The formula ring system, used in the intro and the hero |
| `src/components/intro.tsx` | The 5 second intro, skip button, plays on every load |
| `src/components/hero.tsx` | Hero, kinetic headline, cursor-reactive rings |
| `src/components/make-section.tsx` | Greek node map |
| `src/components/deck.tsx` | One scroll, one section |
| `src/components/travel-sigil.tsx` | Sigil that moves between slides |
| `src/components/tools-section.tsx` | Products with Tools, Apps, Games filter |
| `src/components/story-section.tsx` | Core values and timeline |
| `src/components/join-section.tsx` | Audience CTAs and social icons |
| `src/components/gauge.tsx` | Scroll pressure gauge, Lv.1 to Lv.3 |
| `src/components/hud.tsx` | Fragment counter, toast, Discord easter egg |
| `src/components/providers.tsx` | Device checks, collectible state |
| `src/app/layout.tsx` | SEO meta, Open Graph, fonts, JSON-LD |
| `src/app/globals.css` | Slide sizing, cursor, reduced-motion rules |

## The intro

About 3 seconds. The sigil draws itself with the logo in the centre. Then the sigil grows into its place on Home, the logo flies up to the hero, and the title, tagline, button and side menu slide in.

- **Skip** button, and the Esc key.
- Plays on every load.
- With `prefers-reduced-motion`: a short fade of the logo and the three words.
- Without JavaScript: the overlay is hidden.

## The game layer

- **Gauge.** Bottom left. The needle follows scroll. Lv.1 Exotic, Lv.2 Passionate, Lv.3 Revolutionize. Change the thresholds in `levels` in `content.ts`.
- **Cursor.** A crosshair ring with a short trail. Mouse only.
- **Magnetic buttons.** Mouse only.
- **Fragments.** Three faint glyph fragments are hidden: in the hero, on the sealed tool plate, and at the end of the timeline. They are real buttons, so the hunt works by keyboard. Progress is not saved, so a refresh resets it.
- **Easter egg.** Finding all three completes the formula and shows a "Claim reward" button, which is a rickroll. "Reset hunt" clears progress.

## Motion and mobile

- `prefers-reduced-motion`: normal scrolling, no custom cursor, no magnetic pull, no spinning rings. Counters and slides do not animate.
- Touch devices: native scroll, no custom cursor, no tilt, the logo is dropped from the hero rings, lighter motion.
- No 3D library. The hero piece is a light SVG, so there is nothing to fall back from. If you want React Three Fiber later, load it with `next/dynamic` and keep `FormulaSvg` as the fallback.

## Quality checks

- Semantic landmarks, one `h1`, skip link, focus styles, keyboard access for the map, plates, timeline and fragments.
- External links open in a new tab with `rel="noopener noreferrer"` and a screen-reader note.
- Lighthouse, run locally through a gzip server (like Vercel): mobile Performance 95 to 96, desktop 99 to 100. Accessibility, Best Practices and SEO 100. Check again on your deployed URL.
