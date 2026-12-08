"use client";

import { m } from "framer-motion";
import { useState } from "react";
import { campEvent, tools } from "@/content";
import { Collectible } from "./collectible";
import { LineSigil } from "./line-sigil";
import { Button, card, SectionHead } from "./ui";

const art: Record<string, { src: string; alt: string; cover?: boolean }> = {
  mas: { src: "/assets/dev-network.webp", alt: "XPR Developer Network emblem" },
  snap: { src: "/assets/mark-gear.webp", alt: "XPR gear mark" },
  game1: { src: "/assets/sky-a.webp", alt: "", cover: true },
  game2: { src: "/assets/sky-b.webp", alt: "", cover: true },
  camp: { src: "/assets/motto.webp", alt: "XPR Developer Network" },
};

export function ToolsSection() {
  const [filter, setFilter] = useState<string>("all");
  const all = filter === "all";
  const inFilter = (id: string, category: string) => id === "all" || category === id;
  const items = tools.items.filter((t) => inFilter(filter, t.category));

  return (
    <section id="tools" aria-labelledby="tools-title" className="screen relative">
      <LineSigil />
      <SectionHead id="tools-title" label={tools.label} title={tools.title} sub={tools.sub} />

      <div className="screen-body relative">
      <div role="group" aria-label="Filter products" className="mb-5 flex max-w-full flex-wrap self-start border border-line bg-panel/80 p-1">
        {tools.filters.map((f) => {
          const on = f.id === filter;
          const count = tools.items.filter((t) => inFilter(f.id, t.category)).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f.id)}
              className={`relative min-w-0 ${f.id === "camp" && campEvent.live ? "!pr-9" : ""} px-3 py-2.5 font-body text-xs uppercase tracking-[0.2em] transition-colors duration-300 sm:min-w-32 sm:px-4 sm:tracking-[0.25em] ${
                on ? "bg-gold font-semibold text-ink" : "text-mute hover:text-bone"
              }`}
            >
              {f.label}
              <span className="ml-2 opacity-60">{count}</span>
              {f.id === "camp" && campEvent.live ? <Alert /> : null}
            </button>
          );
        })}
      </div>

      <ul
        key={filter}
        className={all ? "grid gap-3 sm:grid-cols-3 xl:grid-cols-6" : "flex flex-wrap justify-start gap-4"}
      >
        {items.map((t, i) => (
          <m.li
            key={t.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
            className={`${card} relative flex w-full flex-col overflow-hidden ${all ? "p-4" : "max-w-[22rem] p-6"}`}
          >
            <div className={`flex items-center justify-center border-b border-line bg-ink ${
                all ? "-mx-4 -mt-4 mb-4 h-[clamp(5rem,14svh,9rem)]" : "-mx-6 -mt-6 mb-5 h-[clamp(7rem,18svh,12rem)]"
              }`}>
              {art[t.id] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={art[t.id].src}
                  alt={art[t.id].alt}
                  width={600}
                  height={338}
                  loading="lazy"
                  className={`h-full w-full ${art[t.id].cover ? "object-cover" : "object-contain"}`}
                />
              ) : (
                <span aria-hidden="true" className="h-12 w-12 rotate-45 border border-gold/60" />
              )}
            </div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">{t.status}</p>
            <h3 className={`mt-2 font-display font-medium leading-tight text-bone ${all ? "text-base" : "text-2xl"}`}>{t.name}</h3>
            <p className={`mt-2 text-mute ${all ? "text-sm" : ""}`}>{t.benefit}</p>
            {t.id === "camp" && campEvent.live ? <EventBar /> : null}
            {t.versions.length > 0 ? (
              <p className={`mt-3 font-body tracking-wider text-lilac ${all ? "text-xs" : "text-sm"}`}>
                {t.versions.map((v) => `${v.label} ${v.value}`).join("  ·  ")}
              </p>
            ) : null}
            <div className="mt-auto pt-5">
              <Button href={t.button.href} variant={t.versions.length ? "ghost" : "lilac"} className={`w-full ${all ? "!px-2 !text-[11px] !tracking-[0.12em]" : "!px-4"}`}>
                {all && !t.versions.length ? "Discord" : t.button.label}
              </Button>
            </div>
            {t.locked ? <Collectible id="tools" className="right-2 top-2" /> : null}
            {t.id === "camp" && campEvent.live ? <Alert /> : null}
          </m.li>
        ))}
      </ul>
      </div>
    </section>
  );
}

/** "!" marker while a camp event is running. */
function Alert() {
  return (
    <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center">
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-gold-hi opacity-60" />
      <span aria-hidden="true" className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gold-hi font-body text-xs font-bold text-ink">
        !
      </span>
      <span className="sr-only">Event running now</span>
    </span>
  );
}

/** Where the current event is, step by step. */
function EventBar() {
  const { stages, stage, title } = campEvent;
  return (
    <div className="mt-3">
      <p className="text-sm text-bone">{title}</p>
      <div
        role="progressbar"
        aria-label={`${title}: ${stages[stage]}`}
        aria-valuemin={1}
        aria-valuemax={stages.length}
        aria-valuenow={stage + 1}
        className="mt-2 flex gap-1"
      >
        {stages.map((s, i) => (
          <span key={s} className={`h-1.5 flex-1 ${i < stage ? "bg-gold" : i === stage ? "animate-pulse bg-gold-hi" : "bg-line"}`} />
        ))}
      </div>
      <p className="mt-1 font-body text-xs uppercase tracking-[0.15em] text-gold-hi">{stages[stage]}</p>
    </div>
  );
}
