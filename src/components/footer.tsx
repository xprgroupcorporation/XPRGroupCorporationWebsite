import { site } from "@/content";

/** One line, inside the last slide. */
export function Footer() {
  return (
    <footer className="mt-6 text-center font-body text-xs tracking-wider text-mute">
      {site.copyright} · Exotic • Passionate • Revolutionize.
    </footer>
  );
}
