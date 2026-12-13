import { nav, site } from "@/content";

/** Site map and company line, inside the last slide. */
export function Footer() {
  return (
    <footer className="mt-6 border-t border-line pt-3 text-center font-body text-xs tracking-wider text-mute">
      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 uppercase tracking-[0.2em]">
          {nav.map((n) => (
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
