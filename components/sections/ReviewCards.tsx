import Reveal from "@/components/Reveal";
import { reviews } from "@/lib/content";

export default function ReviewCards({ limit }: { limit?: number }) {
  return (
    <div className="grid-3">
      {reviews.slice(0, limit).map((r) => (
        <Reveal as="figure" className="card review" style={{ margin: 0 }} key={r.name}>
          <blockquote>{r.quote}</blockquote>
          <figcaption className="person">
            <span className={`avatar tint-${r.tint}`} aria-hidden="true">
              {r.initials}
            </span>
            <span>
              <strong>{r.name}</strong>
              <span>{r.role}</span>
              <span>{r.country}</span>
            </span>
          </figcaption>
        </Reveal>
      ))}
    </div>
  );
}
