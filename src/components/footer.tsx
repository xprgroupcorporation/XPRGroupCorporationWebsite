"use client";

import { useLang } from "./providers";

/** Site map and company line, inside the last slide. */
/** `home` goes before the section links on other pages, so they lead back to Home. */
export function Footer({ home = "" }: { home?: string }) {
  const { t, tr } = useLang();
  const { nav, pages, site } = t;
  return (
    <footer className="mt-6 border-t border-line pt-3 text-center font-body text-xs tracking-wider text-mute">
      <nav aria-label={tr("Footer")}>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 uppercase tracking-[0.2em]">
          {[...nav.map((n) => ({ ...n, href: home + n.href })), ...pages].map((n) => (
            <li key={n.href}>
              <a href={n.href} className="transition-colors hover:text-gold-hi">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-2">
        {site.copyright} · {site.footerNote.replace(".", "")} · Exotic • Passionate • Revolutionize.
      </p>
    </footer>
  );
}
