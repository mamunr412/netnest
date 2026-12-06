import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/sections/Eyebrow";
import ContactForm from "@/components/ContactForm";
import { aboutBullets, mission } from "@/lib/content";
import { mailto, site, tel } from "@/lib/site";

export default function AboutContact() {
  return (
    <Reveal
      as="section"
      id="about"
      className="scroll-mt-20 border-t border-line bg-paper-2 py-20 sm:py-24"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <Eyebrow tone="navy">Corporate Identity</Eyebrow>
            <h2 id="about-title" className="font-display text-3xl font-bold text-ink">
              About {site.name}
            </h2>
            <p className="text-base leading-relaxed text-ink-soft">
              <strong className="text-ink">{site.name}</strong> is a United States registered media and podcast production company
              led by {site.founder.name}, {site.founder.title}. {mission}
            </p>
            <ul className="grid gap-2 text-sm text-ink-soft sm:grid-cols-2">
              {aboutBullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {b}
                </li>
              ))}
            </ul>

            <div className="space-y-4 rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-6">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-900">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Registered Business Entity
                  </div>
                  <div className="mt-0.5 font-semibold text-ink">{site.name}</div>
                  <address className="mt-1 text-sm not-italic text-ink-soft">
                    {site.address.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
              <div className="flex items-start gap-3.5 border-t border-line pt-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Official Support</div>
                  <a href={mailto} className="mt-0.5 block font-medium text-brand-600 hover:underline">
                    {site.email}
                  </a>
                  <a href={tel} className="mt-0.5 block text-sm text-ink-soft hover:text-ink">
                    Tel: {site.phone.display}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-white p-7 shadow-lg shadow-navy-950/5 sm:p-9">
              <h3 className="mb-2 font-display text-2xl font-bold text-ink">Start Growing Your Podcast</h3>
              <p className="mb-6 text-sm text-ink-soft">
                Tell us about your show, release schedule and goals. We reply by email with a production plan.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
