"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content";

/**
 * No top bar. The company name appears top left after Home.
 * The section list sits above the level gauge, bottom left.
 */
export function Header() {
  const [active, setActive] = useState<string>(nav[0].href);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      let current: string = nav[0].href;
      for (const n of nav) {
        const el = document.getElementById(n.href.slice(1));
        if (el && el.offsetTop <= mid) current = n.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header>
      {/* Brand mark: hidden on Home, faint from the second slide on */}
      <a
        id="brand-mark"
        href="#top"
        aria-label={`${site.name}, back to top`}
        className={`fixed left-4 top-4 z-50 flex items-center gap-2 font-display text-[11px] font-medium uppercase tracking-[0.2em] text-bone transition-opacity duration-500 hover:opacity-100 focus-visible:opacity-100 sm:left-6 sm:text-sm ${
          active === nav[0].href ? "invisible opacity-0" : "visible opacity-40"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/xpr-logo.webp" alt="" width={44} height={33} className="h-7 w-auto" />
        <span>{site.name}</span>
      </a>

      <nav aria-label="Primary" className="asm asm-side fixed bottom-[4.75rem] left-4 z-50 hidden lg:block">
        <ul className="border-l border-line">
          {nav.map((n) => {
            const on = n.href === active;
            return (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={on ? "true" : undefined}
                  className={`-ml-px block border-l py-[3px] pl-2.5 font-body uppercase tracking-[0.12em] transition-all duration-300 ${
                    on
                      ? "border-gold text-[11px] font-semibold text-gold-hi"
                      : "border-transparent text-[8.5px] text-bone/45 hover:text-bone"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
