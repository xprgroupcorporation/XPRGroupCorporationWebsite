import { m } from "framer-motion";
import { useLang } from "./providers";

/** The optional add-ons for MAS, shown in place of a screenshot. */
export function MasAddons() {
  const { masAddons } = useLang().t;
  return (
    <div className="flex min-h-full flex-col justify-center gap-4 px-10 py-3 lg:px-12">
      <div className="text-center">
        <p className="font-body text-[10px] uppercase tracking-[0.35em] text-gold">{masAddons.label}</p>
        <h4 className="mt-1 font-display text-2xl text-bone">{masAddons.title}</h4>
        <p className="mt-1 text-sm text-mute">{masAddons.sub}</p>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {masAddons.items.map((a, i) => (
          <m.li
            key={a.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
            className="group flex items-center gap-3 border border-line bg-gradient-to-br from-violet/15 via-panel to-panel p-2.5 transition-colors hover:border-gold/70"
          >
            <span aria-hidden="true" className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <span className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(168_92_255/0.38),transparent)]" />
              <span className="absolute bottom-0 h-[14%] w-3/5 rounded-[100%] bg-black/55 blur-[4px]" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/assets/addons/${a.id}.webp`} alt="" loading="lazy" className="relative h-full w-full object-contain brightness-110 drop-shadow-[0_0_5px_rgb(216_191_255/0.35)] transition-transform duration-300 group-hover:scale-110" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm leading-tight text-bone">{a.name}</p>
              <p className="mt-0.5 text-xs leading-snug text-mute">{a.text}</p>
            </div>
          </m.li>
        ))}
      </ul>
      <p className="text-center text-xs text-mute">{masAddons.note}</p>
    </div>
  );
}
