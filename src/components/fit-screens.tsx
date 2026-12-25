"use client";

import { useEffect } from "react";

const SMALLEST = 0.75; // below this the text gets too small to read, so the slide scrolls instead

/**
 * Keeps every slide as tall as the screen it is on, live. A slide whose content is
 * even slightly taller needs an extra swipe to get past (see deck.tsx), so its
 * heading and body are zoomed out just enough to fit. CSS `zoom` changes the
 * layout itself, unlike a transform, so the slide really does get shorter.
 */
export function FitScreens() {
  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>("main > section.screen"));
    let raf = 0;
    const due = new Set<HTMLElement>();
    // The smallest each slide has needed at this window size and in this language. It stays there, so the heading does not
    // grow and shrink as the products rotate.
    const least = new Map<HTMLElement, number>();
    let size = "";

    const fit = (slide: HTMLElement) => {
      // Only what takes up room. Backgrounds and pop-ups float over the slide and are left alone.
      const parts = Array.from(slide.children).filter((el): el is HTMLElement => {
        if (!(el instanceof HTMLElement)) return false;
        const { position } = getComputedStyle(el);
        return position !== "absolute" && position !== "fixed";
      });
      const zoom = (z: number) => parts.forEach((el) => (el.style.zoom = z < 1 ? String(z) : ""));

      let z = least.get(slide) ?? 1;
      zoom(z);
      // Zooming out also lets lines run longer, so measure again after each step.
      for (let step = 0; step < 4 && z > SMALLEST; step++) {
        const over = slide.offsetHeight - window.innerHeight;
        if (over <= 1) break;
        const content = parts.reduce((sum, el) => sum + el.getBoundingClientRect().height, 0);
        if (!content) break;
        z = Math.max(SMALLEST, Math.floor(z * (1 - (over + 2) / content) * 1000) / 1000);
        zoom(z);
      }
      least.set(slide, z);
    };

    const queue = (changed: Iterable<HTMLElement> = slides) => {
      for (const s of changed) due.add(s);
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          // A pinch-zoom also shrinks the window height; the page is left as it is then.
          if ((window.visualViewport?.scale ?? 1) > 1.05) return;
          const now = `${window.innerWidth}x${window.innerHeight} ${document.documentElement.lang}`;
          if (now !== size) {
            size = now;
            least.clear();
            slides.forEach((s) => due.add(s));
          }
          due.forEach(fit);
          due.clear();
        });
    };
    const all = () => queue();
    const slidesOf = (nodes: Node[]) =>
      slides.filter((s) => nodes.some((n) => s.contains(n)));

    // Another product picked, a picture or font arriving: only the slide it happened on is measured again.
    const sizes = new ResizeObserver((list) => queue(slidesOf(list.map((e) => e.target))));
    const watch = (slide: HTMLElement) => {
      sizes.observe(slide);
      slide.querySelectorAll(":scope > *, .screen-body > *, .screen-body > * > *").forEach((el) => sizes.observe(el));
    };
    const swapped = new MutationObserver((list) => {
      const changed = slidesOf(list.map((r) => r.target));
      changed.forEach(watch);
      queue(changed);
    });
    slides.forEach((s) => swapped.observe(s, { childList: true, subtree: true }));

    slides.forEach(watch);
    queue();
    // Window size and the phone's address bar
    window.addEventListener("resize", all);
    document.fonts?.ready.then(all);
    return () => {
      cancelAnimationFrame(raf);
      sizes.disconnect();
      swapped.disconnect();
      window.removeEventListener("resize", all);
    };
  }, []);

  return null;
}
