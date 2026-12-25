"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef } from "react";
import { links } from "@/content";
import { FragmentIcon } from "./fragment-icon";
import { useGame, useLang } from "./providers";

/** Corner counter, toast and the reward easter egg dialog. */
export function Hud() {
  const { game } = useLang().t;
  const { found, total, unlocked, pulse, toast, openEgg } = useGame();

  return (
    <>
      <div className="asm asm-up fixed bottom-3 right-3 z-[60] sm:bottom-5 sm:right-5">
        <button
          type="button"
          onClick={unlocked ? openEgg : undefined}
          aria-disabled={!unlocked}
          aria-label={`${found.length}/${total} ${game.counterLabel.toLowerCase()}. ${
            unlocked ? game.egg.cta : game.counterHint
          }`}
          title={unlocked ? game.egg.cta : game.counterHint}
          className={`plate flex items-center gap-1.5 px-2 py-1 font-body text-[11px] uppercase tracking-[0.12em] outline-none focus-visible:ring-2 focus-visible:ring-lilac ${
            unlocked ? "text-lilac" : "text-bone"
          }`}
        >
          <m.span
            key={pulse}
            initial={{ scale: 1.5, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="flex h-4 w-4 items-center justify-center"
            aria-hidden="true"
          >
            <FragmentIcon active={unlocked} />
          </m.span>
          <span aria-hidden="true">
            {found.length}/{total}
          </span>
        </button>
      </div>

      <div
        aria-live="polite"
        role="status"
        className="pointer-events-none fixed bottom-12 right-3 z-[60] sm:bottom-14 sm:right-5"
      >
        <AnimatePresence>
          {toast ? (
            <m.p
              key={toast.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="plate px-3 py-2 font-body text-sm text-gold-hi"
            >
              {toast.text}
            </m.p>
          ) : null}
        </AnimatePresence>
      </div>

      <EggDialog />
    </>
  );
}

function EggDialog() {
  const { t, tr } = useLang();
  const { game } = t;
  const { eggOpen, closeEgg, reset } = useGame();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (!eggOpen) return;
    lastFocus.current = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEgg();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [eggOpen, closeEgg]);

  return (
    <AnimatePresence>
      {eggOpen ? (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4"
          onClick={closeEgg}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="egg-title"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="plate relative w-full max-w-md p-8 text-center"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 text-gold/70">
              <i className="absolute left-0 top-0 h-4 w-4 border-l border-t border-current" />
              <i className="absolute right-0 top-0 h-4 w-4 border-r border-t border-current" />
              <i className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-current" />
              <i className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-current" />
            </span>
            <p className="mb-2 font-body text-xs uppercase tracking-[0.3em] text-violet">
              {game.egg.kicker}
            </p>
            <h2 id="egg-title" className="mb-3 font-display text-6xl uppercase leading-none text-bone">
              {game.egg.title}
            </h2>
            <p className="mb-6 text-lg text-mute">{game.egg.text}</p>
            <a
              href={links.reward}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cut mb-3 inline-flex min-h-12 w-full items-center justify-center bg-lilac px-6 py-3 font-display text-lg uppercase tracking-wider text-ink hover:bg-bone"
            >
              {game.egg.cta}
              <span className="sr-only"> ({tr("opens in a new tab")})</span>
            </a>
            <div className="flex justify-center gap-6 font-body text-sm uppercase tracking-[0.18em]">
              <button
                ref={closeRef}
                type="button"
                onClick={closeEgg}
                className="text-bone underline-offset-4 hover:text-gold-hi hover:underline"
              >
                {game.egg.close}
              </button>
              <button
                type="button"
                onClick={reset}
                className="text-mute underline-offset-4 hover:text-violet hover:underline"
              >
                {game.egg.reset}
              </button>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
