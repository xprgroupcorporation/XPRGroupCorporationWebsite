"use client";

import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { links, type careers } from "@/content";
import { CareersSigil, dialStop } from "./careers-sigil";
import { Cursor } from "./cursor";
import { Deck } from "./deck";
import { FitScreens } from "./fit-screens";
import { Footer } from "./footer";
import { Header, SkipLink } from "./header";
import { MailMenu } from "./mail-menu";
import { Providers, useCaps, useLang } from "./providers";
import { Button, card, SectionHead } from "./ui";

/** An email that is already half written. `about` goes in the subject. */
const mailTo = (mail: typeof careers.mail, about?: string) =>
  `${links.email}?subject=${encodeURIComponent(about ? `${mail.subject}: ${about}` : mail.subject)}&body=${encodeURIComponent(mail.body.replace(/\n/g, "\r\n"))}`;

const address = links.email.replace("mailto:", "");
const small = "font-body text-[11px] uppercase tracking-[0.3em] text-gold";

const TURN = 2000; // the dial moves on by itself this often
const REST = 6000; // and waits this long after someone picks a kind of work

/** Where the dial points, and how long it stays there before moving on. */
type Dial = { at: number; wait: number };

export function CareersPage() {
  const [dial, setDial] = useState<Dial>({ at: 0, wait: TURN });
  const [chosen, setChosen] = useState<number | null>(null); // goes along to the last slide and into the email
  return (
    <Providers>
      <SkipLink href="#work" />
      <Deck />
      <FitScreens />
      <Cursor />
      <Menu />
      <CareersSigil active={dial.at} />
      <main className="relative z-10">
        <Seat />
        <Work dial={dial} setDial={setDial} onChoose={setChosen} />
        <Hello chosen={chosen} />
      </main>
      <MailMenu />
    </Providers>
  );
}

function Menu() {
  const { careers } = useLang().t;
  return <Header items={careers.sections} extra={[{ label: careers.back, href: "/" }]} sub />;
}

/** First slide: nothing is open, but there is a seat. */
function Seat() {
  const { hero, mail, openings } = useLang().t.careers;
  const hiring = openings.length > 0;
  return (
    <section id="careers" aria-labelledby="careers-title" className="screen">
      <div className="screen-body">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="max-lg:text-center">
            <p className={small}>{hero.label}</p>
            <h1
              id="careers-title"
              className="mt-3 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium uppercase leading-[1.08] tracking-wide text-bone"
            >
              {hero.title[0]} <span className="block text-gold-hi">{hero.title[1]}</span>
            </h1>
            <p className="mt-7 inline-flex items-center gap-3 border border-line bg-panel/80 px-4 py-2.5 text-sm font-medium text-lilac">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rotate-45 border border-violet ${hiring ? "bg-violet" : ""}`} />
              {hiring ? hero.open : hero.closed}
            </p>
            {hiring ? (
              <ul className="mt-4 grid gap-2 text-left">
                {openings.map((o) => (
                  <li key={o.title}>
                    <a href={mailTo(mail, o.title)} className={`${card} block px-4 py-3`}>
                      <span className="font-display uppercase tracking-wide text-gold-hi">{o.title}</span>
                      <span className="block text-sm text-bone/80">{o.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-lg text-bone/85">{hero.text}</p>
            )}
            <div className="mt-8 flex flex-wrap gap-4 max-lg:justify-center">
              <Button href="#work" variant="gold">
                {hero.more}
              </Button>
              <Button href="#hello">{hero.cta}</Button>
            </div>
          </div>

          {/* The sigil rests here (careers-sigil.tsx). */}
          <div data-seat className="mx-auto aspect-square w-[min(100%,72svh)] max-lg:w-[min(82%,46svh)]" />
        </div>
      </div>
    </section>
  );
}

/** Second slide: the dial turns by itself until someone picks a kind of work. The button takes it to the last slide. */
function Work({ dial, setDial, onChoose }: { dial: Dial; setDial: (d: Dial) => void; onChoose: (i: number) => void }) {
  const { work } = useLang().t.careers;
  const { reduced } = useCaps();
  const { at } = dial;
  const onPick = (i: number) => setDial({ at: i, wait: REST });
  const fields = work.groups.flatMap((g) => g.fields);
  const field = fields[at];
  const count = fields.length;

  // It rests while the slide is out of view, while the button is pointed at (so it can't change under
  // the pointer), and while someone moves through the slide with the keyboard.
  const slide = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [aimed, setAimed] = useState(false);
  const [keys, setKeys] = useState(false);
  useEffect(() => {
    if (!slide.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.6 });
    io.observe(slide.current);
    return () => io.disconnect();
  }, []);
  const turning = seen && !aimed && !keys && !reduced;
  useEffect(() => {
    if (!turning) return;
    const timer = setTimeout(() => setDial({ at: (dial.at + 1) % count, wait: TURN }), dial.wait);
    return () => clearTimeout(timer);
  }, [turning, dial, count, setDial]);

  const segment = work.groups.findIndex((g) => g.fields.includes(field)); // 0 Alpha in gold, 1 Beta in violet
  return (
    <section
      ref={slide}
      id="work"
      aria-labelledby="work-title"
      className="screen"
      onFocus={(e) => setKeys(e.target.matches(":focus-visible"))}
      onBlur={() => setKeys(false)}
    >
      <SectionHead id="work-title" label={work.label} title={work.title} sub={work.sub} />
      <div className="screen-body">
        {/* On wide screens the dial sits on the left, so the sigil crosses the screen on every slide change */}
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div className="grid grid-cols-2 gap-3">
            {work.groups.map((g, gi) => (
              <div key={g.title} className="flex flex-col">
                <h3 className={`mb-2.5 flex items-center gap-3 border-b pb-2 ${gi ? "border-violet/60 text-lilac" : "border-gold/60 text-gold-hi"}`}>
                  <span className="font-serif text-4xl leading-none">{g.letter}</span>
                  <span>
                    <span className="block font-display text-lg font-medium leading-tight">{g.name}</span>
                    <span className="block font-body text-xs tracking-wide text-bone/80">{g.title}</span>
                  </span>
                </h3>
                <ul className="grid flex-1 auto-rows-fr gap-2">
                  {g.fields.map((f, fi) => {
                    const i = gi * work.groups[0].fields.length + fi;
                    const on = i === at;
                    return (
                      <li key={f.id}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => onPick(i)}
                          className={`flex h-full w-full items-start gap-3 border px-4 py-2.5 text-left transition-colors duration-300 ${
                            on ? `bg-[#1c1030] ${gi ? "border-lilac" : "border-gold"}` : "border-line bg-panel/80 hover:border-gold/50"
                          }`}
                        >
                          <span aria-hidden="true" className={`mt-2 h-2.5 w-2.5 shrink-0 rotate-45 border ${on ? (gi ? "border-lilac bg-lilac" : "border-gold-hi bg-gold-hi") : gi ? "border-violet" : "border-gold"}`} />
                          <span>
                            <span className={`block font-display text-base font-medium uppercase tracking-wide ${on ? (gi ? "text-lilac" : "text-gold-hi") : "text-bone"}`}>{f.name}</span>
                            <span className="mt-0.5 block text-sm leading-snug text-bone/80">{f.text}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="order-first flex flex-col items-center gap-6">
            {/* The stops on the dial can be pressed too. The list does the same job for keyboards and screen readers. */}
            <div data-seat aria-hidden="true" className="relative aspect-square w-[min(100%,56svh)] max-lg:w-[min(78%,36svh)]">
              {fields.map((f, i) => (
                <button
                  key={f.id}
                  type="button"
                  tabIndex={-1}
                  title={f.name}
                  onClick={() => onPick(i)}
                  style={dialStop(i, fields.length)}
                  className="absolute h-[14%] w-[14%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                />
              ))}
            </div>
            <div className="text-center">
              <p aria-live={dial.wait === REST ? "polite" : "off"} className={`mb-3 font-display text-xl uppercase tracking-wide ${segment ? "text-lilac" : "text-gold-hi"}`}>
                <span className="mr-2 font-serif normal-case">{work.groups[segment].letter}</span>
                {field.name}
              </p>
              <div onPointerEnter={(e) => setAimed(e.pointerType === "mouse")} onPointerLeave={() => setAimed(false)}>
                <Button href="#hello" variant="gold" onClick={() => onChoose(at)}>
                  {work.cta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Last slide: what to write, where to send it, and the honest small print. */
function Hello({ chosen }: { chosen: number | null }) {
  const { hello, mail, work } = useLang().t.careers;
  const field = chosen === null ? undefined : work.groups.flatMap((g) => g.fields)[chosen];
  const segment = work.groups.find((g) => field && g.fields.includes(field));
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copying is blocked in some in-app browsers. The address is on screen, so it can be selected by hand.
    }
  };
  return (
    <section id="hello" aria-labelledby="hello-title" className="screen relative isolate">
      {/* The sigil rests here, large and faint. On wide screens the letter shows in the free space
          beside the heading. The opacity set here is how bright the sigil is. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden">
        <div data-seat className="absolute left-[62%] top-[41%] aspect-square w-[min(135svh,125vw)] -translate-x-1/2 -translate-y-1/2 opacity-[0.24] lg:left-[74%] lg:top-[15%] lg:w-[96svh] lg:opacity-60" />
      </div>
      <SectionHead id="hello-title" label={hello.label} title={hello.title} sub={hello.sub} />
      <div className="screen-body">
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.1fr_1fr]">
          <ol className="grid gap-3">
            {hello.steps.map((s, i) => (
              <m.li
                key={s.name}
                initial={{ opacity: 0, x: -36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-center gap-6 border border-line bg-panel/80 px-6 py-5"
              >
                <span aria-hidden="true" className="w-8 shrink-0 text-center font-display text-4xl text-violet">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-lg font-medium uppercase tracking-wide text-bone">{s.name}</span>
                  <span className="mt-1 block text-[15px] text-bone/80">{s.text}</span>
                </span>
              </m.li>
            ))}
          </ol>

          <div className="flex flex-col border border-gold/40 bg-panel/90 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className={small}>{hello.contactTitle}</h3>
              {/* The kind of work brought along from the slide before */}
              {field && segment ? (
                <p className="font-display text-lg uppercase leading-none tracking-wide text-gold-hi">
                  <span className="mr-2 font-serif normal-case">{segment.letter}</span>
                  {field.name}
                </p>
              ) : null}
            </div>
            <div className="mt-4 grid gap-3">
              <Button href={mailTo(mail, field?.name)} variant="gold" className="w-full">
                {hello.email}
              </Button>
            </div>
            <p className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-bone">
              <span className="select-all [overflow-wrap:anywhere]">{address}</span>
              <button type="button" onClick={copy} className="min-h-10 text-gold underline-offset-4 hover:text-gold-hi hover:underline">
                <span aria-live="polite">{copied ? hello.copied : hello.copy}</span>
              </button>
            </p>
            <h3 className={`${small} mt-5 border-t border-line pt-5`}>{hello.knowTitle}</h3>
            <ul className="mt-3 grid gap-2 text-[15px] leading-snug text-bone/80">
              {hello.know.map((k) => (
                <li key={k} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-violet" />
                  {k}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Footer home="/" />
    </section>
  );
}
