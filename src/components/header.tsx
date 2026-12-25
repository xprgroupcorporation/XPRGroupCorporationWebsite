"use client";

import { useEffect, useState } from "react";
import { useLang } from "./providers";

/**
 * No top bar. The company name appears top left after Home.
 * The section list sits above the level gauge, bottom left.
 */
type Item = { label: string; href: string };

/** Other pages pass their own `items` and set `sub`, so the brand mark shows at once and leads Home. */
export function Header({ items: own, extra: ownExtra, sub = false }: { items?: readonly Item[]; extra?: readonly Item[]; sub?: boolean }) {
  const { t, tr } = useLang();
  const { nav, pages, site } = t;
  const items = own ?? nav;
  const extra = ownExtra ?? pages;
  const [active, setActive] = useState<string>(items[0].href);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      let current: string = items[0].href;
      for (const n of items) {
        const el = document.getElementById(n.href.slice(1));
        if (el && el.offsetTop <= mid) current = n.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <header>
      {/* Brand mark: hidden on Home, faint from the second slide on */}
      <a
        id="brand-mark"
        lang="en"
        href={sub ? "/" : "#top"}
        aria-label={sub ? `${site.name}, ${tr("Home")}` : `${site.name}, ${tr("back to top")}`}
        className={`fixed left-4 top-4 z-50 flex items-center gap-2 font-display text-[11px] font-medium uppercase tracking-[0.2em] text-bone transition-opacity duration-500 hover:opacity-100 focus-visible:opacity-100 sm:left-6 sm:text-sm ${
          !sub && active === items[0].href ? "invisible opacity-0" : "visible opacity-40"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/xpr-logo.webp" alt="" width={44} height={33} className="h-7 w-auto" />
        <span>{site.name}</span>
      </a>

      <nav aria-label={tr("Main menu")} className="asm asm-side fixed bottom-[4.75rem] left-4 z-50 hidden lg:block">
        <ul className="border-l border-line">
          {[...items, ...extra].map((n) => {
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

      <LangSwitch />
    </header>
  );
}

/** EN / ไทย, top right on every page. The choice is remembered on this device. */
function LangSwitch() {
  const { lang, toggle } = useLang();
  const on = "font-semibold text-gold-hi";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === "en" ? "EN / ไทย: เปลี่ยนเป็นภาษาไทย" : "EN / ไทย: switch to English"}
      className="lang-switch asm fixed right-3 top-3 z-50 inline-flex min-h-10 items-center gap-1.5 border border-line bg-ink/90 px-3 font-body text-xs text-mute hover:border-gold hover:text-gold-hi sm:right-6"
    >
      <span className={lang === "en" ? on : ""}>EN</span>
      <span aria-hidden="true">/</span>
      <span className={lang === "th" ? on : ""}>ไทย</span>
    </button>
  );
}

/** First stop for keyboard users. */
export function SkipLink({ href }: { href: string }) {
  const { tr } = useLang();
  return (
    <a
      href={href}
      className="sr-only z-[400] bg-violet px-4 py-2 font-display text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      {tr("Skip to content")}
    </a>
  );
}
