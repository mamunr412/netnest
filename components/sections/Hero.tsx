import Link from "next/link";
import { heroStats } from "@/lib/content";

export default function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden pb-20 pt-20 sm:pb-28 sm:pt-28" aria-labelledby="hero-title">
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-medium text-ink-soft sm:text-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" aria-hidden="true"></span>
          <span>US-Registered Podcast Production &amp; Digital Media Agency</span>
        </div>
        <h1
          id="hero-title"
          className="gradient-text mx-auto mb-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
        >
          Broadcast-Grade Podcast Production &amp; Digital Audio Publishing
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg lg:text-xl">
          From concept scripting and 48kHz multi-track studio mastering to dynamic ad architecture and multi-platform RSS publishing on Apple Podcasts &amp; Spotify.
        </p>
        <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/pricing"
            className="w-full rounded-xl bg-brand-600 px-8 py-4 text-center text-base font-semibold text-white shadow-xl shadow-brand-600/20 transition-all hover:bg-brand-700 sm:w-auto"
          >
            Explore Production Packages
          </Link>
          <Link
            href="/#featured-work"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-ink bg-transparent px-8 py-4 text-base font-semibold text-ink transition-all hover:bg-ink hover:text-white sm:w-auto"
          >
            <svg className="h-5 w-5 text-brand-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                clipRule="evenodd"
              />
            </svg>
            <span>Listen to Our Shows</span>
          </Link>
        </div>
        <ul
          className="mx-auto grid max-w-4xl grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-3"
          aria-label="Highlights"
        >
          {heroStats.map((s) => (
            <li key={s.value} className="rounded-2xl border border-line bg-white p-4 shadow-sm shadow-navy-950/5">
              <div className={`font-display text-xl font-bold sm:text-2xl ${s.tone}`}>{s.value}</div>
              <div className="mt-1 text-xs text-ink-soft sm:text-sm">{s.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
