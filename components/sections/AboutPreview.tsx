import Link from "next/link";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/sections/Eyebrow";
import { aboutBullets, mission } from "@/lib/content";
import { site } from "@/lib/site";

export default function AboutPreview() {
  return (
    <Reveal
      as="section"
      className="section"
      aria-labelledby="about-preview-title"
    >
      <div className="container about-grid">
        <div className="founder">
          <div className="avatar" aria-hidden="true">
            {site.founder.initials}
          </div>
          <Eyebrow>Founder-led agency</Eyebrow>
          <h3>{site.founder.name}</h3>
          <p>{site.founder.title}</p>
        </div>
        <div className="about-copy">
          <Eyebrow>About us</Eyebrow>
          <h2 id="about-preview-title">Your partner in podcast growth</h2>
          <p>{mission}</p>
          <ul className="check-list">
            {aboutBullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <Link className="btn btn-ghost" href="/about">
            More about us
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
