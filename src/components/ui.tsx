"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { Magnetic } from "./magnetic";
import { useLang } from "./providers";

/* ------------------------------------------------------------------ */
/* Button: one clean rectangle. Outline by default, solid for primary  */
/* ------------------------------------------------------------------ */

type Variant = "violet" | "gold" | "lilac" | "ghost";

const variants: Record<Variant, string> = {
  violet: "bg-violet text-ink hover:bg-lilac",
  gold: "bg-gold text-ink hover:bg-gold-hi",
  lilac: "border border-lilac/70 text-bone hover:bg-lilac hover:text-ink",
  ghost: "border border-bone/70 text-bone hover:bg-bone hover:text-ink",
};

export function Button({
  href,
  children,
  variant = "ghost",
  className = "",
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
}) {
  const { tr } = useLang();
  const external = /^https?:\/\//.test(href);
  return (
    <Magnetic className={className.includes("w-full") ? "w-full" : ""}>
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3 font-body text-sm font-medium uppercase tracking-[0.3em] transition-colors duration-200 ${variants[variant]} ${className}`}
      >
        {children}
        {external ? <span className="sr-only"> ({tr("opens in a new tab")})</span> : null}
      </a>
    </Magnetic>
  );
}

/* ------------------------------------------------------------------ */
/* Section head: small label, title, one line                          */
/* ------------------------------------------------------------------ */

export function SectionHead({
  label,
  title,
  sub,
  id,
}: {
  label: string;
  title: string;
  sub?: string;
  id: string;
}) {
  return (
    <header className="mb-5 max-w-2xl self-start text-left">
      <p className="mb-1.5 font-body text-[11px] uppercase tracking-[0.35em] text-gold">{label}</p>
      <m.h2
        id={id}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-display text-[clamp(1.5rem,min(5vw,5svh),2.5rem)] font-medium uppercase leading-[1.1] tracking-wide text-bone"
      >
        {title}
      </m.h2>
      {sub ? <p className="mt-1.5 text-base text-mute">{sub}</p> : null}
    </header>
  );
}

/** Flat card. One thin line, no ornaments. */
export const card = "border border-line bg-panel/80 transition-colors duration-300 hover:border-gold/50";
