import Reveal from "@/components/Reveal";
import { reviews } from "@/lib/content";

const tints = [
  "bg-navy-50 text-navy-900",
  "bg-brand-50 text-brand-600",
  "bg-brand-50 text-brand-600",
  "bg-brand-50 text-brand-600",
];

export default function ReviewCards({ limit }: { limit?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {reviews.slice(0, limit).map((r) => (
        <Reveal
          as="figure"
          className="m-0 flex flex-col justify-between rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-7 transition-all hover:border-brand-500/40 hover:shadow-md"
          key={r.name}
        >
          <blockquote className="m-0 mb-6 text-sm leading-relaxed text-ink-soft sm:text-base">{r.quote}</blockquote>
          <figcaption className="flex items-center gap-3">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${tints[r.tint % tints.length]}`}
              aria-hidden="true"
            >
              {r.initials}
            </span>
            <span className="flex flex-col text-xs text-ink-soft">
              <strong className="text-sm text-ink">{r.name}</strong>
              <span>{r.role}</span>
              <span>{r.country}</span>
            </span>
          </figcaption>
        </Reveal>
      ))}
    </div>
  );
}
