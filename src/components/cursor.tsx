"use client";

import { useEffect, useRef } from "react";
import { useCaps } from "./providers";

type Point = { x: number; y: number; t: number };

const TRAIL_MS = 220;
const BURST_MS = 360;
const GOLD = "240, 213, 138";
const VIOLET = "168, 92, 255";
const QUARTER = Math.PI / 2;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Aiming sigil cursor, in three moves:
 *  aim in   - over something clickable, two squares spin in and lock on
 *  build up - while the button is held, it tightens and spins faster
 *  aim out  - on release, one square bursts outward and fades
 * Fine pointers only. Off under reduced motion.
 */
export function Cursor() {
  const { fine, reduced } = useCaps();
  const active = fine && !reduced;
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    };

    const pos = { x: -100, y: -100 };
    const trail: Point[] = [];
    const bursts: Point[] = [];
    let visible = false;
    let hovering = false;
    let held = false;
    let aim = 0; // 0 idle, 1 locked on
    let charge = 0; // 0 loose, 1 fully held
    let spin = 0;
    let raf = 0;
    let last = 0;

    const square = (half: number, angle: number, color: string, alpha: number, width: number) => {
      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(${color}, ${alpha})`;
      ctx.lineWidth = width;
      ctx.strokeRect(-half, -half, half * 2, half * 2);
      ctx.restore();
    };

    const diamond = (x: number, y: number, r: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      ctx.fill();
    };

    const draw = (now: number) => {
      raf = 0;
      const dt = Math.min(last ? now - last : 16, 50);
      last = now;
      const ease = (rate: number) => 1 - Math.exp(-dt * rate);

      aim = mix(aim, hovering || held ? 1 : 0, ease(0.014));
      charge = mix(charge, held ? 1 : 0, ease(held ? 0.006 : 0.02));
      if (hovering || held) spin += dt * (0.0011 + charge * 0.007);
      // At rest it settles back to a clean diamond.
      else spin = mix(spin, Math.round(spin / QUARTER) * QUARTER, ease(0.012));

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      while (trail.length && now - trail[0].t > TRAIL_MS) trail.shift();
      while (bursts.length && now - bursts[0].t > BURST_MS) bursts.shift();

      if (visible) {
        // Short faint trail
        ctx.lineCap = "round";
        for (let i = 1; i < trail.length; i++) {
          const life = Math.max(1 - (now - trail[i].t) / TRAIL_MS, 0);
          ctx.strokeStyle = `rgba(${VIOLET}, ${life * 0.45})`;
          ctx.lineWidth = life * 2.5;
          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.stroke();
        }

        // Outer gold square, and a violet one that spins in when aiming
        square(mix(7, 14, aim) - charge * 4, QUARTER / 2 + spin, GOLD, 0.95, 1.2);
        if (aim > 0.02) square(mix(30, 14, aim) - charge * 4, -spin * 1.5, VIOLET, aim, 1.4);

        // Four needle points that close in while held
        const reach = mix(13, 24, aim) - charge * 9;
        const length = mix(3, 7, aim);
        for (let k = 0; k < 4; k++) {
          const a = k * QUARTER;
          const dx = Math.sin(a);
          const dy = -Math.cos(a);
          ctx.strokeStyle = `rgba(${GOLD}, ${mix(0.55, 0.95, aim)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pos.x + dx * reach, pos.y + dy * reach);
          ctx.lineTo(pos.x + dx * (reach + length), pos.y + dy * (reach + length));
          ctx.stroke();
        }

        // Core: exactly where the click lands
        ctx.shadowColor = `rgb(${VIOLET})`;
        ctx.shadowBlur = 6 + charge * 14;
        diamond(pos.x, pos.y, 3 + charge * 2, charge > 0.5 ? "#f4f0fa" : `rgb(${VIOLET})`);
        ctx.shadowBlur = 0;
      }

      for (const b of bursts) {
        const t = (now - b.t) / BURST_MS;
        const out = 1 - Math.pow(1 - t, 3);
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(QUARTER / 2 + out * QUARTER * 0.5);
        ctx.strokeStyle = `rgba(${GOLD}, ${1 - t})`;
        ctx.lineWidth = 1.5;
        const half = 8 + out * 20;
        ctx.strokeRect(-half, -half, half * 2, half * 2);
        ctx.restore();
        for (let k = 0; k < 4; k++) {
          const d = 14 + out * 30;
          diamond(b.x + Math.sin(k * QUARTER) * d, b.y - Math.cos(k * QUARTER) * d, 2.5 * (1 - t), `rgba(${VIOLET}, ${1 - t})`);
        }
      }

      // Stop drawing once nothing is moving.
      const settled =
        !hovering && !held && aim < 0.005 && charge < 0.005 && Math.abs(spin - Math.round(spin / QUARTER) * QUARTER) < 0.005;
      if (!settled || trail.length || bursts.length) start();
      else last = 0;
    };

    function start() {
      if (!raf) raf = requestAnimationFrame(draw);
    }

    const clickable = (t: EventTarget | null) =>
      !!(t as Element | null)?.closest?.("a, button, [role='button'], input, summary");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      visible = true;
      hovering = clickable(e.target);
      trail.push({ x: pos.x, y: pos.y, t: performance.now() });
      start();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      held = true;
      start();
    };
    const onUp = () => {
      if (!held) return;
      held = false;
      bursts.push({ x: pos.x, y: pos.y, t: performance.now() });
      start();
    };
    // Scrolling moves the page under a still mouse, so look again.
    const onScroll = () => {
      if (!visible) return;
      hovering = clickable(document.elementFromPoint(pos.x, pos.y));
      start();
    };
    const onLeave = () => {
      visible = false;
      hovering = false;
      held = false;
      trail.length = 0;
      start();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [active]);

  if (!active) return null;

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[500] h-full w-full" />;
}
