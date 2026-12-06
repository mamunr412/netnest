"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { shows } from "@/lib/content";

const DURATION = 30;

// Warm harmonic bed per show (Web Audio synthesized preview, no audio files).
const chords = [
  [146.83, 220.0, 261.63],
  [164.81, 246.94, 329.63],
  [174.61, 220.0, 261.63],
];

const sampleLabels = ["Episode intro preview", "Show trailer preview", "Launch teaser preview"];

const themes = [
  {
    cover: "from-navy-900 to-navy-800",
    badge: "text-white",
    sub: "text-navy-200",
    btn: "bg-brand-600 text-white hover:bg-brand-700",
    bar: "from-brand-600 to-brand-600",
    eq: ["bg-brand-500", "bg-brand-500"],
  },
  {
    cover: "from-brand-700 to-brand-600",
    badge: "text-white",
    sub: "text-brand-200",
    btn: "bg-brand-600 text-white hover:bg-brand-700",
    bar: "from-brand-600 to-brand-600",
    eq: ["bg-brand-500", "bg-brand-500"],
  },
  {
    cover: "from-navy-950 to-navy-900",
    badge: "text-white",
    sub: "text-brand-200",
    btn: "bg-brand-600 text-white hover:bg-brand-700",
    bar: "from-brand-600 to-brand-600",
    eq: ["bg-brand-500", "bg-brand-500"],
  },
];

const fmt = (sec: number) => {
  const s = Math.floor(sec);
  return `0:${s < 10 ? "0" + s : s} / 0:30`;
};

export default function FeaturedShows() {
  const [active, setActive] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState<number[]>(() => shows.map(() => 0));
  const elapsedRef = useRef<number[]>(shows.map(() => 0));
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopSound = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    oscRef.current.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        /* already stopped */
      }
    });
    oscRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      stopSound();
      ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
    };
  }, [stopSound]);

  const startTone = (index: number) => {
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!ctxRef.current) ctxRef.current = new Ctor();
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.4);
      master.connect(ctx.destination);
      chords[index % chords.length].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.connect(master);
        osc.start();
        oscRef.current.push(osc);
      });
    } catch (err) {
      console.warn("AudioContext preview fallback:", err);
    }
  };

  const setTime = (index: number, value: number) => {
    elapsedRef.current[index] = value;
    setElapsed([...elapsedRef.current]);
  };

  const toggle = (index: number) => {
    if (active === index) {
      stopSound();
      setActive(null);
      return;
    }
    stopSound();
    if (elapsedRef.current[index] >= DURATION) elapsedRef.current[index] = 0;
    setActive(index);
    startTone(index);
    timerRef.current = setInterval(() => {
      const next = elapsedRef.current[index] + 0.25;
      if (next >= DURATION) {
        setTime(index, 0);
        stopSound();
        setActive(null);
      } else {
        setTime(index, next);
      }
    }, 250);
  };

  const seekClick = (e: MouseEvent<HTMLButtonElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setTime(index, ratio * DURATION);
  };

  const seekKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setTime(index, Math.min(DURATION - 0.25, elapsedRef.current[index] + 3));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setTime(index, Math.max(0, elapsedRef.current[index] - 3));
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {shows.map((s, i) => {
        const t = themes[i % themes.length];
        const playing = active === i;
        const pct = (elapsed[i] / DURATION) * 100;
        return (
          <article
            key={s.id}
            className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm shadow-navy-950/5 transition-all hover:border-brand-500/40 hover:shadow-md"
          >
            <div>
              <div
                className={`relative mb-5 flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br p-5 ${t.cover}`}
                aria-hidden="true"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${t.badge}`}
                  >
                    {s.category}
                  </span>
                  <span className="font-mono text-xs text-white/70">Client show</span>
                </div>
                <h4 className="font-display text-xl font-extrabold leading-tight text-white">{s.title}</h4>
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">{s.title}</h3>
              <p className="mb-6 text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </div>

            <div>
              <div className="rounded-xl border border-line bg-paper p-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-label={`${playing ? "Pause" : "Play"} preview of ${s.title}`}
                    aria-pressed={playing}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-md transition-all ${t.btn}`}
                  >
                    {playing ? (
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg className="ml-0.5 h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="truncate font-medium text-ink-soft">{sampleLabels[i % sampleLabels.length]}</span>
                      <span className="font-mono text-ink-muted">{fmt(elapsed[i])}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => seekClick(e, i)}
                      onKeyDown={(e) => seekKey(e, i)}
                      aria-label={`Seek preview of ${s.title}`}
                      className="block h-2 w-full cursor-pointer overflow-hidden rounded-full bg-paper-2"
                    >
                      <span
                        className={`block h-full bg-gradient-to-r transition-all duration-150 ${t.bar}`}
                        style={{ width: `${pct}%` }}
                      />
                    </button>
                  </div>
                  <div
                    className={`flex h-5 items-end gap-0.5 px-1 ${playing ? "" : "eq-paused"}`}
                    aria-hidden="true"
                  >
                    {[0, 1, 0, 1].map((c, k) => (
                      <span key={k} className={`eq-bar h-full w-1 rounded-full ${t.eq[c]}`}></span>
                    ))}
                  </div>
                </div>
              </div>
              <a
                href={s.spotify}
                target="_blank"
                rel="noopener"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline"
              >
                Listen on Spotify<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
