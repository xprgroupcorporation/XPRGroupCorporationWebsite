"use client";

import { useEffect } from "react";

/**
 * Slide-style paging for mouse and keyboard: one gesture, one section.
 * Touch screens use CSS scroll snapping instead (see globals.css).
 * Off under reduced motion, where the page scrolls normally.
 */
const DURATION = 850;
const THRESHOLD = 40; // wheel distance before a page turns
const QUIET = 160; // trackpads keep firing, so wait for this gap

export function Deck() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || still) return;

    let raf = 0;
    let moving = false;
    let waitQuiet = false;
    let sum = 0;
    let quiet: ReturnType<typeof setTimeout>;

    const slides = () => Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const maxY = () => document.documentElement.scrollHeight - window.innerHeight;
    const blocked = () =>
      document.documentElement.classList.contains("intro-lock") || !!document.querySelector('[role="dialog"]');

    const glide = (to: number) => {
      const from = window.scrollY;
      const target = Math.min(Math.max(to, 0), maxY());
      if (Math.abs(target - from) < 2) return;
      cancelAnimationFrame(raf);
      moving = true;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        window.scrollTo(0, from + (target - from) * e);
        if (t < 1) raf = requestAnimationFrame(step);
        else moving = false;
      };
      raf = requestAnimationFrame(step);
    };

    const turn = (dir: 1 | -1) => {
      const list = slides();
      const y = window.scrollY;
      const vh = window.innerHeight;
      let i = 0;
      list.forEach((s, k) => {
        if (s.offsetTop <= y + 2) i = k;
      });
      const cur = list[i];
      if (!cur) return;
      const bottom = cur.offsetTop + cur.offsetHeight;
      // A section taller than the window is read through first.
      if (dir === 1 && bottom - (y + vh) > 8) return glide(Math.min(y + vh * 0.8, bottom - vh));
      if (dir === -1 && y - cur.offsetTop > 8) return glide(Math.max(y - vh * 0.8, cur.offsetTop));
      const next = list[i + dir];
      if (!next) return;
      glide(dir === 1 ? next.offsetTop : Math.max(next.offsetTop, next.offsetTop + next.offsetHeight - vh));
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      if (blocked()) return;
      e.preventDefault();
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        waitQuiet = false;
        sum = 0;
      }, QUIET);
      if (moving || waitQuiet) return;
      sum += e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      if (Math.abs(sum) < THRESHOLD) return;
      turn(sum > 0 ? 1 : -1);
      sum = 0;
      waitQuiet = true;
    };

    // Tab stays on the slide in view (plus the fixed menu), so it never scrolls the page.
    const tabWithinSlide = (back: boolean) => {
      const current = slides().filter((s) => s.offsetTop <= window.scrollY + window.innerHeight / 2).pop();
      const reachable = Array.from(
        document.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]'),
      ).filter((el) => {
        const slide = el.closest("main > section");
        return (
          el.tabIndex >= 0 &&
          (!slide || slide === current) &&
          el.getClientRects().length > 0 &&
          getComputedStyle(el).visibility !== "hidden"
        );
      });
      if (!reachable.length) return;
      const at = reachable.indexOf(document.activeElement as HTMLElement);
      const next = at < 0 ? (back ? reachable.length - 1 : 0) : (at + (back ? -1 : 1) + reachable.length) % reachable.length;
      reachable[next].focus({ preventScroll: true });
    };

    // Only the up and down arrows move between slides.
    const onKey = (e: KeyboardEvent) => {
      if (blocked() || e.altKey || e.ctrlKey || e.metaKey) return;
      const tag = (e.target as Element).tagName;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!moving) turn(e.key === "ArrowDown" ? 1 : -1);
      } else if (e.key === "Tab") {
        e.preventDefault();
        tabWithinSlide(e.shiftKey);
      } else if (["PageDown", "PageUp", "Home", "End"].includes(e.key)) {
        e.preventDefault();
      } else if (e.key === " " && tag !== "BUTTON" && tag !== "A") {
        e.preventDefault(); // Space still presses a focused button
      }
    };

    // Auto-snap: full screen or resizing changes the slide height, so go back to the same slide.
    let slide = 0;
    let resizing = false;
    let settle: ReturnType<typeof setTimeout>;
    const remember = () => {
      if (resizing) return;
      slides().forEach((s, k) => {
        if (s.offsetTop <= window.scrollY + window.innerHeight / 2) slide = k;
      });
    };
    const onResize = () => {
      resizing = true;
      cancelAnimationFrame(raf);
      moving = false;
      clearTimeout(settle);
      settle = setTimeout(() => {
        const el = slides()[slide];
        if (el) window.scrollTo(0, Math.min(el.offsetTop, maxY()));
        resizing = false;
      }, 200);
    };
    remember();
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("resize", onResize);

    // In-page links use the same glide.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", `#${id}`);
      glide(el.offsetTop);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(quiet);
      clearTimeout(settle);
      window.removeEventListener("scroll", remember);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
