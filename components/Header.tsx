"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  // The menu is "open" only for the route it was opened on, so navigating closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 4);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setOpenPath(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container header-inner">
        <Logo />
        <nav aria-label="Primary">
          <ul className="nav-list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <a className="btn btn-ghost btn-sm" href={site.whatsapp} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <Link className="btn btn-primary btn-sm" href="/contact">
            Talk to us
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span></span>
          </button>
        </div>
      </div>
      <nav className={`mobile-menu${open ? " open" : ""}`} id="mobile-menu" aria-label="Mobile">
        {navLinks.map((l) => (
          <Link key={l.href} className="m-link" href={l.href} aria-current={current(l.href)}>
            {l.label}
          </Link>
        ))}
        <div className="btn-row">
          <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <Link className="btn btn-primary" href="/contact">
            Talk to us
          </Link>
        </div>
      </nav>
    </header>
  );
}
