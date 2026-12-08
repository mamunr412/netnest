import Image from "next/image";
import Reveal from "@/components/Reveal";
import { shows } from "@/lib/content";
import type { Show } from "@/lib/content";

const covers = [
  "from-navy-900 to-navy-800",
  "from-brand-700 to-brand-600",
  "from-navy-950 to-navy-900",
];

function Cover({ show, index }: { show: Show; index: number }) {
  if (show.image) {
    return (
      <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-xl bg-black">
        <Image
          src={show.image}
          alt={`${show.title} cover art`}
          fill
          sizes="320px"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className={`flex h-44 w-full flex-col justify-between rounded-xl bg-gradient-to-br p-5 text-white ${covers[index % covers.length]}`}
      aria-hidden="true"
    >
      <span className="self-start rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider">
        {show.category}
      </span>
      <span className="font-display text-xl font-extrabold leading-tight text-white">
        {show.title}
      </span>
    </div>
  );
}

function SpotifyLink({ href }: { href: string }) {
  return (
    <a
      className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:bg-brand-700 after:absolute after:inset-0 after:rounded-2xl"
      href={href}
      target="_blank"
      rel="noopener"
    >
      Listen on Spotify<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Full-width rows used on the portfolio page. */
export function ShowRows() {
  return (
    <div className="space-y-8">
      {shows.map((s, i) => (
        <Reveal
          as="section"
          className="relative grid scroll-mt-24 items-center gap-8 rounded-2xl border border-line bg-white p-6 shadow-sm shadow-navy-950/5 transition-all hover:border-brand-500/40 hover:shadow-md sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
          id={s.id}
          aria-labelledby={`${s.id}-title`}
          key={s.id}
        >
          <Cover show={s} index={i} />
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              {s.category}
            </span>
            <h2
              id={`${s.id}-title`}
              className="mb-3 mt-2 font-display text-2xl font-bold text-ink"
            >
              {s.title}
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-ink-soft sm:text-base">
              {s.text}
            </p>
            {s.spotify && <SpotifyLink href={s.spotify} />}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
