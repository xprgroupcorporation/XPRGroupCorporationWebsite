"use client";

import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "./providers";

/**
 * Plain email links do nothing on a computer without a mail app. So every `mailto:` link on the
 * site opens this small window instead: Gmail, Outlook on the web, the mail app, or copy the address.
 * The subject and the half-written text go along. Without JavaScript the links still work as usual.
 */
type Letter = { href: string; to: string; subject: string; body: string };

function read(href: string): Letter {
  const [to, query = ""] = href.replace(/^mailto:/, "").split("?");
  const parts = new URLSearchParams(query);
  return { href, to: decodeURIComponent(to), subject: parts.get("subject") ?? "", body: parts.get("body") ?? "" };
}

/** A web address with the filled-in parts only. */
const web = (base: string, parts: Record<string, string>) =>
  base +
  Object.entries(parts)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");

export function MailMenu() {
  const { tr } = useLang();
  const [letter, setLetter] = useState<Letter | null>(null);
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="mailto:"]:not([data-mail-app])');
      if (!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      setCopied(false);
      setLetter(read(link.getAttribute("href")!));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!letter) return;
    const back = document.activeElement as HTMLElement | null;
    const items = () => Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
    items()[0]?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLetter(null);
      else if (e.key === "Tab") {
        // Tab stays inside the window.
        const list = items();
        e.preventDefault();
        const now = list.indexOf(document.activeElement as HTMLElement);
        list[(now + (e.shiftKey ? -1 : 1) + list.length) % list.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      back?.focus({ preventScroll: true });
    };
  }, [letter]);

  if (!letter) return null;
  const { href, to, subject, body } = letter;
  const close = () => setLetter(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(to);
      setCopied(true);
    } catch {
      // Copying is blocked in some in-app browsers. The address is on screen, so it can be selected by hand.
    }
  };
  const row = "flex min-h-12 items-center justify-center border px-5 py-3 font-body text-sm font-medium tracking-wider transition-colors";
  const quiet = `${row} border-line text-bone hover:border-gold hover:text-gold-hi`;

  return createPortal(
    <m.div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mail-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/[0.93] p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <m.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
        className="w-full max-w-md border border-gold/60 bg-panel p-7 text-center shadow-[0_0_80px_rgba(168,92,255,0.35)]"
      >
        <h2 id="mail-title" className="font-display text-2xl font-medium text-gold-hi">
          {tr("Send us an email")}
        </h2>
        <p className="mt-1 text-bone/80">{tr("Where do you want to write it?")}</p>
        <div className="mt-5 grid gap-2.5">
          <a
            href={web("https://mail.google.com/mail/?view=cm&fs=1&", { to, su: subject, body })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className={`${row} border-gold bg-gold font-semibold text-ink hover:bg-gold-hi`}
          >
            Gmail
            <span className="sr-only"> ({tr("opens in a new tab")})</span>
          </a>
          <a
            href={web("https://outlook.live.com/mail/0/deeplink/compose?", { to, subject, body })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className={quiet}
          >
            Outlook
            <span className="sr-only"> ({tr("opens in a new tab")})</span>
          </a>
          <a href={href} data-mail-app="" onClick={close} className={quiet}>
            {tr("Mail app on this device")}
          </a>
        </div>
        <p className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line pt-4 text-sm text-bone">
          <span className="select-all [overflow-wrap:anywhere]">{to}</span>
          <button type="button" onClick={copy} className="min-h-10 text-gold underline-offset-4 hover:text-gold-hi hover:underline">
            <span aria-live="polite">{copied ? tr("Copied") : tr("Copy email address")}</span>
          </button>
        </p>
        <button type="button" onClick={close} className="mt-2 min-h-10 px-4 text-sm text-bone/70 hover:text-bone">
          {tr("Close")}
        </button>
      </m.div>
    </m.div>,
    document.body,
  );
}
