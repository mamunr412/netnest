import Link from "next/link";
import Eyebrow from "@/components/sections/Eyebrow";
import { platformChips } from "@/lib/content";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <Eyebrow>Podcast Marketing Agency</Eyebrow>
          <h1 id="hero-title">
            Podcast Marketing &amp; <em>Promotion</em> Agency
          </h1>
          <p className="hero-sub">
            We help podcasters reach new listeners on Spotify, Apple Podcasts, YouTube and social media through
            organic, data-driven promotion.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" href="/services">
              View services
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              Talk to us
            </Link>
          </div>
          <ul className="chips" aria-label="Platforms">
            {platformChips.map((c) => (
              <li className="chip" key={c}>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-art">
          <svg viewBox="0 0 520 520" role="img" aria-label="Decorative concentric arcs and sound wave bars">
            <g fill="none" strokeLinecap="round">
              <path d="M40 330a220 220 0 0 1 440 0" stroke="#0A1F44" strokeWidth="14" />
              <path d="M90 330a170 170 0 0 1 340 0" stroke="#009092" strokeWidth="14" />
              <path d="M140 330a120 120 0 0 1 240 0" stroke="#0A1F44" strokeWidth="14" opacity=".55" />
              <path d="M190 330a70 70 0 0 1 140 0" stroke="#009092" strokeWidth="14" opacity=".7" />
            </g>
            <circle cx="260" cy="330" r="22" fill="#0E1A2E" />
            <g fill="#0A1F44">
              <rect x="40" y="380" width="14" height="40" rx="7" />
              <rect x="72" y="365" width="14" height="70" rx="7" fill="#009092" />
              <rect x="104" y="385" width="14" height="30" rx="7" />
              <rect x="136" y="355" width="14" height="90" rx="7" />
              <rect x="168" y="375" width="14" height="50" rx="7" fill="#009092" />
              <rect x="200" y="350" width="14" height="100" rx="7" />
              <rect x="232" y="372" width="14" height="56" rx="7" />
              <rect x="264" y="345" width="14" height="110" rx="7" fill="#009092" />
              <rect x="296" y="368" width="14" height="64" rx="7" />
              <rect x="328" y="352" width="14" height="96" rx="7" />
              <rect x="360" y="380" width="14" height="40" rx="7" fill="#009092" />
              <rect x="392" y="360" width="14" height="80" rx="7" />
              <rect x="424" y="383" width="14" height="34" rx="7" />
              <rect x="456" y="372" width="14" height="56" rx="7" fill="#009092" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
