"use client";

import { AnimatePresence, m } from "framer-motion";
import { FragmentIcon } from "./fragment-icon";
import { useGame, useLang, type CollectibleId } from "./providers";

/**
 * Hidden glyph fragment. Faint until hovered or focused. Selecting it collects it.
 * Reachable by keyboard so the hunt works without a mouse.
 */
export function Collectible({
  id,
  className = "",
}: {
  id: CollectibleId;
  className?: string;
}) {
  const { game } = useLang().t;
  const { found, collect } = useGame();
  const isFound = found.includes(id);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        collect(id);
      }}
      aria-label={isFound ? game.alreadyFound : game.collectibleLabel}
      className={`group absolute z-20 flex h-11 w-11 items-center justify-center outline-none ${className}`}
    >
      <span
        className={`relative flex h-9 w-9 items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:opacity-100 group-focus-visible:scale-125 group-focus-visible:opacity-100 ${
          isFound ? "opacity-70" : "opacity-[0.18]"
        }`}
      >
        <FragmentIcon active={isFound} />
        <AnimatePresence>
          {isFound ? (
            <m.span
              key="ring"
              initial={{ scale: 0.6, opacity: 0.9 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="absolute inset-0 rounded-full border border-lilac"
            />
          ) : null}
        </AnimatePresence>
      </span>
      <span className="absolute inset-0 rounded-full group-focus-visible:ring-2 group-focus-visible:ring-lilac" />
    </button>
  );
}
