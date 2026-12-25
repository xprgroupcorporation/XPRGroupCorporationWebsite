"use client";

import { m } from "framer-motion";
import type { ReactNode, SVGProps } from "react";
import { CardDoor } from "./card-door";
import { Footer } from "./footer";
import {
  ChatIcon,
  CodeIcon,
  ControllerIcon,
  InstagramIcon,
  MedalIcon,
  YouTubeIcon,
} from "./icons";
import { useLang } from "./providers";
import { card, SectionHead } from "./ui";

const MailIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 7 8.5-7" />
  </svg>
);

const TikTokIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" {...p}>
    <path d="M14 3v12a4.5 4.5 0 1 1-4.5-4.5M14 3c.4 2.9 2.6 5 5.5 5.2" />
  </svg>
);

const StoreIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M5 8h14l1 12H4Z" />
    <path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5" strokeLinecap="round" />
  </svg>
);

// Each service keeps its own accent, so people spot theirs fast.
const style: Record<string, { icon: (p: SVGProps<SVGSVGElement>) => ReactNode; color: string }> = {
  discord: { icon: ChatIcon, color: "#9aa5ff" },
  github: { icon: CodeIcon, color: "#a98bff" },
  mas: { icon: CodeIcon, color: "#d4af5a" },
  roblox: { icon: ControllerIcon, color: "#e4e0ec" },
  youtube: { icon: YouTubeIcon, color: "#ff5a5a" },
  instagram: { icon: InstagramIcon, color: "#f09be0" },
  medal: { icon: MedalIcon, color: "#ffe45c" },
  mail: { icon: MailIcon, color: "#9dee90" },
  store: { icon: StoreIcon, color: "#f0d58a" },
  tiktok: { icon: TikTokIcon, color: "#5ef0e8" },
};

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** Business card (the door to the careers page) on the left, links grouped on the right. */
export function JoinSection() {
  const { join } = useLang().t;
  return (
    <section id="join" aria-labelledby="join-title" className="screen">
      <SectionHead id="join-title" label={join.label} title={join.title} />

      <div className="screen-body">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <CardDoor />

          <div className="flex flex-col gap-4">
            <p className="font-display text-xl text-bone lg:text-2xl">{join.sub}</p>
            {join.groups.map((g, gi) => (
              <m.div
                key={g.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ amount: 0.4 }}
                transition={{ delay: 0.1 + gi * 0.12, duration: 0.45 }}
              >
                <h3 className="mb-2 flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.3em] text-gold">
                  {g.title}
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.links.map((l) => {
                    const { icon: Icon, color } = style[l.id];
                    const main = l.id === "discord";
                    return (
                      <li key={l.id} className={`min-w-[8.5rem] flex-1 ${l.id === "mail" ? "basis-full" : ""}`}>
                        <a
                          href={l.href}
                          {...external(l.href)}
                          className={`flex h-full items-center gap-3 px-4 py-3 font-body text-sm tracking-wider transition-colors ${
                            main ? "bg-gold font-semibold text-ink hover:bg-gold-hi" : `${card} text-bone hover:text-gold-hi`
                          }`}
                        >
                          <span style={main ? undefined : { color }} className="shrink-0">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="min-w-0 [overflow-wrap:anywhere]">{l.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </m.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}
