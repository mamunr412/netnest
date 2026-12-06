import { shows } from "@/lib/content";

const themes = [
  "from-navy-900 to-navy-800",
  "from-brand-700 to-brand-600",
  "from-navy-950 to-navy-900",
];

const spotifyId = (url: string) => url.split("/show/")[1]?.split(/[?#/]/)[0] ?? "";

export default function FeaturedShows() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {shows.map((s, i) => (
        <article
          key={s.id}
          className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm shadow-navy-950/5 transition-all hover:border-brand-500/40 hover:shadow-md"
        >
          <div>
            <div
              className={`relative mb-5 flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br p-5 ${themes[i % themes.length]}`}
              aria-hidden="true"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {s.category}
                </span>
                <span className="font-mono text-xs text-white/70">Featured work</span>
              </div>
              <h4 className="font-display text-xl font-extrabold leading-tight text-white">{s.title}</h4>
            </div>
            <h3 className="mb-2 font-display text-lg font-bold text-ink">{s.title}</h3>
            <p className="mb-6 text-sm leading-relaxed text-ink-soft">{s.text}</p>
          </div>

          {s.spotify && (
          <div>
            <iframe
              src={`https://open.spotify.com/embed/show/${spotifyId(s.spotify)}?utm_source=generator&theme=0`}
              width="100%"
              height="152"
              style={{ borderRadius: "12px", border: 0 }}
              loading="lazy"
              title={`${s.title} on Spotify`}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
            <a
              href={s.spotify}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline"
            >
              Listen on Spotify<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          )}
        </article>
      ))}
    </div>
  );
}
