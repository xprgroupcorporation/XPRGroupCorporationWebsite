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

    const fit = (slide: HTMLElement) => {
      // Only what takes up room. Backgrounds and pop-ups float over the slide and are left alone.
      const parts = Array.from(slide.children).filter((el): el is HTMLElement => {
        if (!(el instanceof HTMLElement)) return false;
        const { position } = getComputedStyle(el);
        return position !== "absolute" && position !== "fixed";
      });
      const zoom = (z: number) => parts.forEach((el) => (el.style.zoom = z < 1 ? String(z) : ""));

      let z = 1;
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
    };

    const queue = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          slides.forEach(fit);
        });
    };

    // Window size, the phone's address bar, another product picked, a picture or font arriving.
    const sizes = new ResizeObserver(queue);
    const watch = () => {
      sizes.disconnect();
      slides.forEach((s) => {
        sizes.observe(s);
        s.querySelectorAll(":scope > *, .screen-body > *, .screen-body > * > *").forEach((el) => sizes.observe(el));
      });
    };
    const swapped = new MutationObserver(() => {
      watch();
      queue();
    });
    slides.forEach((s) => swapped.observe(s, { childList: true, subtree: true }));

    watch();
    queue();
    window.addEventListener("resize", queue);
    document.fonts?.ready.then(queue);
    return () => {
      cancelAnimationFrame(raf);
      sizes.disconnect();
      swapped.disconnect();
      window.removeEventListener("resize", queue);
    };
  }, []);

  return null;
}
