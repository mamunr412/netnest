import { trustBadges } from "@/lib/content";

export default function TrustBadges() {
  return (
    <section className="trust" aria-label="Trust badges">
      <div className="container">
        <ul className="trust-list">
          {trustBadges.map((b) => (
            <li key={b.title}>
              <strong>{b.title}</strong>
              <span>{b.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
