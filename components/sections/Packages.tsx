"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/sections/SectionHead";
import { packages } from "@/lib/content";
import type { Package } from "@/lib/content";

const check = (cls: string) => (
  <svg className={`h-5 w-5 shrink-0 ${cls}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const fieldCls =
  "w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wider text-ink";

export default function Packages() {
  const [selected, setSelected] = useState<Package | null>(null);
  const [toast, setToast] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener.current?.focus();
    };
  }, [selected]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(false), 5000);
    return () => clearTimeout(id);
  }, [toast]);

  const open = (pkg: Package) => {
    opener.current = document.activeElement as HTMLElement | null;
    setSelected(pkg);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSelected(null);
    setToast(true);
  };

  return (
    <Reveal
      as="section"
      id="packages"
      className="scroll-mt-20 border-t border-line bg-paper py-20 sm:py-24"
      aria-labelledby="packages-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Clear Retainer &amp; Project Pricing"
          title="Transparent Production Packages"
          titleId="packages-title"
          description="Predictable monthly production retainers with clearly defined deliverables, broadcast turnaround times, and zero hidden agency fees."
        />
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {packages.map((p) => {
            const hot = Boolean(p.badge);
            return (
              <div
                key={p.id}
                className={`relative flex flex-col justify-between rounded-2xl p-8 ${hot ? "border-2 border-brand-600 bg-white shadow-xl shadow-brand-600/10" : "border border-line bg-white shadow-sm shadow-navy-950/5 transition-all hover:border-brand-500/40 hover:shadow-md"}`}
              >
                {p.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-600 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    {p.badge}
                  </div>
                )}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`text-sm font-semibold uppercase tracking-wider text-brand-600`}
                    >
                      {p.tier}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs border border-line bg-paper-2 text-ink-soft`}
                    >
                      Billed Monthly
                    </span>
                  </div>
                  <h3 className="mb-2 font-display text-2xl font-bold text-ink">{p.name}</h3>
                  <p className="mb-6 text-sm text-ink-soft">{p.description}</p>
                  <div className="mb-8 flex items-baseline gap-1 border-b border-line pb-6">
                    <span className="font-display text-4xl font-extrabold text-ink">{p.price}</span>
                    <span className="text-sm text-ink-soft">/month</span>
                  </div>
                  <ul className={`mb-8 space-y-3.5 text-sm text-ink-soft`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        {check("text-brand-600")}
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => open(p)}
                  className={`w-full rounded-xl px-6 py-3.5 text-sm font-semibold transition-all ${hot ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700" : "border border-ink bg-transparent text-ink hover:bg-ink hover:text-white"}`}
                >
                  {p.cta}
                  <span className="sr-only">: {p.name}</span>
                </button>
              </div>
            );
          })}
        </div>
        <p className="mt-10 text-center text-sm font-medium text-ink">
          Custom invoices and secure payment links are issued upon project confirmation.
        </p>
        <p className="mt-3 text-center text-sm text-ink-soft">
          See our{" "}
          <Link href="/refund-policy" className="font-semibold text-brand-600 hover:underline">
            Refund &amp; Cancellation Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms-of-service" className="font-semibold text-brand-600 hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="relative w-full max-w-lg rounded-2xl border border-line bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 p-1 text-ink-muted hover:text-ink"
              aria-label="Close modal"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Onboarding</span>
            <h3 id="booking-title" className="mb-2 mt-1 font-display text-2xl font-bold text-ink">
              Book Your Production Package
            </h3>
            <p className="mb-6 rounded-lg border border-brand-500/20 bg-brand-50 px-3.5 py-2 text-sm font-medium text-brand-700">
              Selected: {selected.name} ({selected.price}/month)
            </p>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label htmlFor="bk-name" className={labelCls}>
                  Your Name *
                </label>
                <input ref={firstField} id="bk-name" type="text" required placeholder="Jordan Taylor" autoComplete="name" className={fieldCls} />
              </div>
              <div>
                <label htmlFor="bk-email" className={labelCls}>
                  Business Email *
                </label>
                <input id="bk-email" type="email" required placeholder="jordan@brand.com" autoComplete="email" className={fieldCls} />
              </div>
              <div>
                <label htmlFor="bk-show" className={labelCls}>
                  Podcast Name or Concept
                </label>
                <input id="bk-show" type="text" placeholder="e.g., The Modern Founder Podcast" className={fieldCls} />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:bg-brand-700"
              >
                Request Onboarding &amp; Invoice Link
              </button>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-brand-600/30 bg-white px-5 py-4 text-ink shadow-2xl"
        >
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-ink">Onboarding Request Sent</div>
            <p className="mt-0.5 text-xs text-ink-soft">
              Our team has received your package selection and will email your onboarding schedule.
            </p>
          </div>
        </div>
      )}
    </Reveal>
  );
}
