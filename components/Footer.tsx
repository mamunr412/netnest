import Link from "next/link";
import Logo from "@/components/Logo";
import { legalLinks, mailto, navLinks, site, tel } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p className="tag">{site.tagline}</p>
            <p>Organic promotion and audience growth for podcasts on Spotify, Apple Podcasts and YouTube.</p>
          </div>
          <div>
            <h2>Pages</h2>
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Legal</h2>
            <ul>
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h2>Contact</h2>
            <address>
              {site.address.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </address>
            <a href={mailto}>{site.email}</a>
            <a href={tel}>{site.phone.display}</a>
            <a href={site.whatsapp} target="_blank" rel="noopener">
              WhatsApp
            </a>
          </div>
          <div>
            <h2>Listen</h2>
            <ul>
              <li>
                <a href={site.spotify} target="_blank" rel="noopener">
                  Spotify
                </a>
              </li>
              <li>
                <a href={site.applePodcasts} target="_blank" rel="noopener">
                  Apple Podcasts
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            &copy; {site.year} {site.name}. All Rights Reserved.
          </span>
          <nav aria-label="Legal">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
