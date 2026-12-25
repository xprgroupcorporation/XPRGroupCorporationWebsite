"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./providers";

// A fixed wave shape, the same on server and browser.
const BARS = Array.from({ length: 48 }, (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 0.7) * 48 + Math.sin(i * 2.3) * 30)));

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * Sound bar for an album's featured track. With no audio file yet (`src` empty)
 * it shows the track name and "coming soon".
 */
export function PreviewBar({
  track,
  src,
  active,
  onPlaying,
}: {
  track: string;
  src: string;
  active: boolean; // false once the slide is off screen
  onPlaying: (on: boolean) => void;
}) {
  const { tr } = useLang();
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const tell = useRef(onPlaying);
  tell.current = onPlaying;

  const set = (playing: boolean) => {
    setOn(playing);
    tell.current(playing);
  };

  useEffect(() => {
    if (!active) audio.current?.pause();
  }, [active]);
  useEffect(() => () => tell.current(false), []);

  const done = length ? time / length : 0;

  return (
    <div className="mt-3 flex max-w-md items-center gap-3 border border-gold/40 bg-panel/80 p-3">
      <button
        type="button"
        disabled={!src}
        aria-label={`${tr(on ? "Pause" : "Play")} ${track}`}
        onClick={() => (on ? audio.current?.pause() : audio.current?.play())}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-hi text-gold-hi transition-colors enabled:hover:bg-gold enabled:hover:text-ink disabled:opacity-50"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d={on ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M8 5l12 7-12 7z"} />
        </svg>
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-bone">{track}</p>
        <div
          aria-hidden="true"
          className={`mt-1 flex h-7 items-center gap-[2px] ${src ? "cursor-pointer" : ""}`}
          onClick={(e) => {
            if (!audio.current || !length) return;
            const r = e.currentTarget.getBoundingClientRect();
            audio.current.currentTime = ((e.clientX - r.left) / r.width) * length;
          }}
        >
          {BARS.map((h, i) => (
            <span
              key={i}
              className={`flex-1 ${i / BARS.length < done ? "bg-gold-hi" : "bg-violet/50"} ${on ? "wave-bar" : ""}`}
              style={{ height: `${h}%`, animationDelay: `${(i % 7) * 0.09}s` }}
            />
          ))}
        </div>
        <p className="mt-0.5 font-body text-[10px] uppercase tracking-[0.2em] text-mute">
          {src ? `${clock(time)} / ${clock(length)}` : tr("Preview coming soon")}
        </p>
      </div>
      {src ? (
        <audio
          ref={audio}
          src={src}
          preload="metadata"
          onPlay={() => set(true)}
          onPause={() => set(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        />
      ) : null}
    </div>
  );
}
