import Link from "next/link";
import Reveal from "@/components/Reveal";
import { shows } from "@/lib/content";

type Show = (typeof shows)[number];

function Cover({ show, index }: { show: Show; index: number }) {
  return (
    <div className={`cover cover--${index}`} aria-hidden="true">
      <span className="cover__cat">{show.category}</span>
      <span className="cover__title">{show.title}</span>
    </div>
  );
}

function SpotifyLink({ href, small }: { href: string; small?: boolean }) {
  return (
    <a className={`btn btn-primary${small ? " btn-sm" : ""}`} href={href} target="_blank" rel="noopener">
      Listen on Spotify<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Compact cards used on the home page. */
export function ShowCards() {
  return (
    <div className="grid-3">
      {shows.map((s, i) => (
        <Reveal as="article" className="card" key={s.id}>
          <Cover show={s} index={i} />
          <span className="show-cat">{s.category}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <div className="show-links">
            <SpotifyLink href={s.spotify} small />
            <Link className="btn btn-ghost btn-sm" href={`/portfolio#${s.id}`}>
              View details
            </Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Full-width rows used on the portfolio page. */
export function ShowRows() {
  return (
    <>
      {shows.map((s, i) => (
        <Reveal as="section" className="show-row" id={s.id} aria-labelledby={`${s.id}-title`} key={s.id}>
          <Cover show={s} index={i} />
          <div>
            <span className="show-cat">{s.category}</span>
            <h2 id={`${s.id}-title`}>{s.title}</h2>
            <p>{s.text}</p>
            <div className="show-links">
              <SpotifyLink href={s.spotify} />
            </div>
          </div>
        </Reveal>
      ))}
    </>
  );
}
