import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/sections/PageHero";
import { mailto, site, tel } from "@/lib/site";

const h = "mb-2 font-display text-xs font-semibold uppercase tracking-widest text-ink-soft";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NETNEST LLC about podcast production: registered office in Kalispell, MT, email and phone, plus a message form that opens your email app.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's talk about your podcast"
        subtitle="Tell us about your show and goals, and we'll get back to you by email."
      />
      <section className="py-14 sm:py-20" aria-label="Contact details and form">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid items-start gap-10 lg:grid-cols-12">
          <ul className="space-y-4 lg:col-span-5">
            <li className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-6">
              <h2 className={h}>Registered office</h2>
              <p className="text-sm leading-relaxed text-ink-soft">
                {site.address.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </li>
            <li className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-6">
              <h2 className={h}>Email</h2>
              <a href={mailto} className="font-medium text-brand-600 hover:underline">{site.email}</a>
            </li>
            <li className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-6">
              <h2 className={h}>Phone</h2>
              <a href={tel} className="font-medium text-brand-600 hover:underline">{site.phone.display}</a>
            </li>
            <li className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-6">
              <h2 className={h}>Legal entity</h2>
              <p className="text-sm text-ink-soft">{site.name}</p>
            </li>
          </ul>
          <div className="rounded-2xl border border-line bg-white p-7 shadow-lg shadow-navy-950/5 sm:p-9 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
