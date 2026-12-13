import { nav, site } from "@/content";

/** Site map and company line, inside the last slide. */
export function Footer() {
  return (
    <footer className="mt-6 max-sm:mt-2 border-t border-line pt-3 max-sm:pt-2 max-sm:pb-6 max-sm:text-[10px] text-center font-body text-xs tracking-wider text-mute">
      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-x-6 max-sm:gap-x-3 gap-y-1 uppercase tracking-[0.2em] max-sm:tracking-[0.1em]">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="transition-colors hover:text-gold-hi">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-2 max-sm:mt-1">
        {site.copyright} · {site.footerNote.replace(".", "")} · Exotic • Passionate • Revolutionize.
      </p>
    </footer>
  );
}
