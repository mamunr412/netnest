import Link from "next/link";
import Logo from "@/components/Logo";
import PaymentIcons from "@/components/PaymentIcons";
import { footerLinks, legalLinks, mailto, site, tel } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-8 md:grid-cols-3">
          <div>
            <Logo chip />
            <div className="mt-4 font-display text-lg font-bold text-white">{site.name}</div>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">{site.tagline}</p>
            <address className="mt-3 text-xs not-italic text-white/80 sm:text-sm">
              {site.address.join(", ")}
              <br />
              <a href={mailto} className="text-brand-300 hover:underline">
                {site.email}
              </a>
              {" • "}
              <a href={tel} className="text-brand-300 hover:underline">
                {site.phone.display}
              </a>
            </address>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-300">Pages</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/70 sm:text-sm">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-300">Legal</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/70 sm:text-sm">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-white/60 md:flex-row">
          <p>
            &copy; {site.year} {site.name}. All rights reserved.
          </p>
          <PaymentIcons />
          <p>Podcast production, audio engineering and distribution.</p>
        </div>
      </div>
    </footer>
  );
}
