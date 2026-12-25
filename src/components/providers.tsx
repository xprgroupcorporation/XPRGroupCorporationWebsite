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
import { copy, say, type Lang } from "@/content";

/* ------------------------------------------------------------------ */
/* Device capabilities                                                 */
/* ------------------------------------------------------------------ */

export type Caps = { reduced: boolean; fine: boolean; small: boolean };

const CapsContext = createContext<Caps>({ reduced: false, fine: false, small: false });
export const useCaps = () => useContext(CapsContext);

/* ------------------------------------------------------------------ */
/* Language: `t` is all the content, `tr` translates one line          */
/* ------------------------------------------------------------------ */

const LangContext = createContext({ lang: "en" as Lang, t: copy.en, tr: (line: string) => line, toggle: () => {} });
export const useLang = () => useContext(LangContext);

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

  const [lang, setLang] = useState<Lang>("en");
  const title = useRef("");
  const t = copy[lang];

  // A script in layout.tsx has already picked the language (saved choice first, then the browser's).
  useEffect(() => {
    if (document.documentElement.lang === "th") setLang("th");
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.lang !== lang) return; // the first render, before the line above has taken effect
    root.classList.remove("lang-wait");
    // Next.js can write the English title back after loading, so this keeps watch.
    const name = () => {
      if (say("th", document.title) !== document.title) title.current = document.title; // the English one
      const want = title.current && say(lang, title.current);
      if (want && document.title !== want) document.title = want;
    };
    name();
    const watch = new MutationObserver(name);
    watch.observe(document.head, { childList: true, characterData: true, subtree: true });
    // Lines changed length: slides fit themselves again and the page stays on the same slide.
    window.dispatchEvent(new Event("resize"));
    return () => watch.disconnect();
  }, [lang]);

  const speech = useMemo(
    () => ({
      lang,
      t,
      tr: (line: string) => say(lang, line),
      toggle: () => {
        const next: Lang = lang === "en" ? "th" : "en";
        // Slides can change height for a moment, so the one on screen is put back where it was.
        const slide = Array.from(document.querySelectorAll("main > section")).find((el) => el.getBoundingClientRect().bottom > window.innerHeight / 2);
        const top = slide?.getBoundingClientRect().top ?? 0;
        setTimeout(() => slide && window.scrollBy(0, slide.getBoundingClientRect().top - top), 100);
        document.documentElement.lang = next;
        setLang(next);
        try {
          localStorage.setItem("lang", next);
        } catch {}
      },
    }),
    [lang, t],
  );
  const { game } = t;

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
  }, [game]);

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
      <LangContext.Provider value={speech}>
        <GameContext.Provider value={state}>
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </LazyMotion>
        </GameContext.Provider>
      </LangContext.Provider>
    </CapsContext.Provider>
  );
}
