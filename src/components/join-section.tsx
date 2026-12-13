"use client";

import { m } from "framer-motion";
import type { ReactNode, SVGProps } from "react";
import { join } from "@/content";
import { Footer } from "./footer";
import {
  ChatIcon,
  CodeIcon,
  ControllerIcon,
  InstagramIcon,
  MedalIcon,
  YouTubeIcon,
} from "./icons";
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

// Each service keeps its own accent, so people spot theirs fast.
const style: Record<string, { icon: (p: SVGProps<SVGSVGElement>) => ReactNode; color: string }> = {
  discord: { icon: ChatIcon, color: "#9aa5ff" },
  github: { icon: CodeIcon, color: "#a98bff" },
  roblox: { icon: ControllerIcon, color: "#e4e0ec" },
  youtube: { icon: YouTubeIcon, color: "#ff5a5a" },
  instagram: { icon: InstagramIcon, color: "#f09be0" },
  medal: { icon: MedalIcon, color: "#ffe45c" },
  mail: { icon: MailIcon, color: "#9dee90" },
  tiktok: { icon: TikTokIcon, color: "#5ef0e8" },
};

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** Business card on the left, links grouped on the right. */
export function JoinSection() {
  return (
    <section id="join" aria-labelledby="join-title" className="screen">
      <SectionHead id="join-title" label={join.label} title={join.title} sub={join.sub} />

      <div className="screen-body">
        <div className="grid items-center gap-8 max-sm:gap-3 lg:grid-cols-[1.1fr_1fr]">
          {/* The merged sigil comes to rest behind this card */}
          <div id="join-card">
            <m.div
              initial={{ opacity: 0, rotateY: -25, x: -40 }}
              whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ amount: 0.4 }}
              whileHover={{ scale: 1.02, rotate: -0.6 }}
              transition={{ duration: 0.6 }}
              className="mx-auto w-full max-w-xl max-sm:max-w-[min(100%,26svh)] border border-gold/40 shadow-[0_24px_70px_-24px_rgba(168,92,255,0.6)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/brand-ring.webp" alt={join.cardAlt} width={1050} height={600} loading="lazy" className="h-auto w-full" />
            </m.div>
          </div>

          <div className="flex flex-col gap-4 max-sm:gap-2">
            {join.groups.map((g, gi) => (
              <m.div
                key={g.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ amount: 0.4 }}
                transition={{ delay: 0.1 + gi * 0.12, duration: 0.45 }}
              >
                <h3 className="mb-2 max-sm:mb-1 flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.3em] text-gold">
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
                          className={`flex items-center gap-3 px-4 py-3 max-sm:px-3 max-sm:py-2 font-body text-sm tracking-wider transition-colors ${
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
