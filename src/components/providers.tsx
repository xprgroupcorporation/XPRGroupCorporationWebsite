"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { game } from "@/content";

/* ------------------------------------------------------------------ */
/* Device capabilities                                                 */
/* ------------------------------------------------------------------ */

export type Caps = { reduced: boolean; fine: boolean; small: boolean };

const CapsContext = createContext<Caps>({ reduced: false, fine: false, small: false });
export const useCaps = () => useContext(CapsContext);

/* ------------------------------------------------------------------ */
/* Collectibles                                                        */
/* ------------------------------------------------------------------ */

export const COLLECTIBLE_IDS = ["hero", "tools", "story"] as const;
export type CollectibleId = (typeof COLLECTIBLE_IDS)[number];

type Toast = { key: number; text: string };

type GameState = {
  found: CollectibleId[];
  total: number;
  unlocked: boolean;
  eggOpen: boolean;
  toast: Toast | null;
  pulse: number;
  collect: (id: CollectibleId) => void;
  reset: () => void;
  openEgg: () => void;
  closeEgg: () => void;
};

const GameContext = createContext<GameState | null>(null);

export function useGame(): GameState {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used inside <Providers>");
  return ctx;
}

/* ------------------------------------------------------------------ */
/* Provider                                                            */
/* ------------------------------------------------------------------ */

export function Providers({ children }: { children: ReactNode }) {
  const [caps, setCaps] = useState<Caps>({ reduced: false, fine: false, small: false });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const small = window.matchMedia("(max-width: 767px)");
    const update = () =>
      setCaps({ reduced: reduce.matches, fine: fine.matches, small: small.matches });
    update();
    const list = [reduce, fine, small];
    list.forEach((m) => m.addEventListener("change", update));
    return () => list.forEach((m) => m.removeEventListener("change", update));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("has-cursor", caps.fine && !caps.reduced);
  }, [caps.fine, caps.reduced]);

  const [found, setFound] = useState<CollectibleId[]>([]);
  const foundRef = useRef<CollectibleId[]>([]);
  const [eggOpen, setEggOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [pulse, setPulse] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const eggTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Progress is not saved: every refresh starts the hunt again.
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      if (eggTimer.current) clearTimeout(eggTimer.current);
    };
  }, []);

  const collect = useCallback((id: CollectibleId) => {
    const current = foundRef.current;
    if (current.includes(id)) {
      setToast({ key: Date.now(), text: game.alreadyFound });
    } else {
      const next = COLLECTIBLE_IDS.filter((c) => c === id || current.includes(c));
      foundRef.current = next;
      setFound(next);
      setPulse((p) => p + 1);
      setToast({ key: Date.now(), text: game.foundToast[next.length - 1] });
      if (next.length === COLLECTIBLE_IDS.length) {
        eggTimer.current = setTimeout(() => setEggOpen(true), 900);
      }
    }
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const reset = useCallback(() => {
    foundRef.current = [];
    setFound([]);
    setEggOpen(false);
    setToast(null);
  }, []);

  const openEgg = useCallback(() => setEggOpen(true), []);
  const closeEgg = useCallback(() => setEggOpen(false), []);

  const state = useMemo<GameState>(
    () => ({
      found,
      total: COLLECTIBLE_IDS.length,
      unlocked: found.length === COLLECTIBLE_IDS.length,
      eggOpen,
      toast,
      pulse,
      collect,
      reset,
      openEgg,
      closeEgg,
    }),
    [found, eggOpen, toast, pulse, collect, reset, openEgg, closeEgg],
  );

  return (
    <CapsContext.Provider value={caps}>
      <GameContext.Provider value={state}>
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LazyMotion>
      </GameContext.Provider>
    </CapsContext.Provider>
  );
}
