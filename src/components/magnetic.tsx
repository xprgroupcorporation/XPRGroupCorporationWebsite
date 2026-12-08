"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { useCaps } from "./providers";

/** Pulls its child toward the pointer when the pointer is close. Fine pointers only. */
export function Magnetic({
  children,
  strength = 0.35,
  reach = 60,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  reach?: number;
  className?: string;
}) {
  const { fine, reduced } = useCaps();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (!fine || reduced) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const inside =
        Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach;
      x.set(inside ? dx * strength : 0);
      y.set(inside ? dy * strength : 0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduced, strength, reach, x, y]);

  return (
    <m.span ref={ref} style={{ x: sx, y: sy }} className={`inline-block ${className}`}>
      {children}
    </m.span>
  );
}
