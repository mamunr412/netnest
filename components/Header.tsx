"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { navLinks } from "@/lib/site";

const arrow = (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  // The menu is "open" only for the route it was opened on, so navigating closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const current = (href: string) => (pathname === href ? "page" : undefined);
  const linkCls = (href: string) =>
    `rounded-full px-3 py-1.5 transition-colors hover:bg-paper-2 hover:text-ink ${pathname === href ? "bg-paper-2 font-semibold text-ink" : ""}`;

  return (
    <header className="glass-nav sticky top-0 z-40 border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Logo eager />
          <nav aria-label="Primary" className="hidden items-center gap-2 text-sm font-medium text-ink-soft md:flex">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)} className={linkCls(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:bg-brand-700 sm:inline-flex"
            >
              <span>Talk to us</span>
              {arrow}
            </Link>
            <button
              type="button"
              className="rounded-xl border border-line p-2.5 text-ink md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`space-y-3 border-b border-line bg-paper px-4 pb-6 pt-2 md:hidden ${open ? "block" : "hidden"}`}
      >
        {navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={current(l.href)}
            className={`block py-2 text-base font-medium hover:text-ink ${pathname === l.href ? "font-semibold text-ink" : "text-ink-soft"}`}
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/contact"
          className="mt-2 block w-full rounded-xl bg-brand-600 py-3 text-center font-semibold text-white hover:bg-brand-700"
        >
          Talk to us
        </Link>
      </nav>
    </header>
  );
}
