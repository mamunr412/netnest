import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/sections/PageHero";
import SectionHead from "@/components/sections/SectionHead";
import { mission, services, team, vision } from "@/lib/content";
import { mailto, site, tel } from "@/lib/site";

const tints = [
  "bg-navy-50 text-navy-900",
  "bg-brand-50 text-brand-600",
  "bg-brand-50 text-brand-600",
  "bg-brand-50 text-brand-600",
];

export const metadata: Metadata = {
  title: "About",
  description:
    "About NETNEST LLC, a US-registered Podcast Production & Digital Media Studio led by Shariear Mahabub Shipon: mission, vision, services, business entity details and team.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Podcast Production & Digital Media Studio" subtitle="Empowering voices through digital audio excellence." />
      <Reveal as="section" className="py-14 sm:py-20" aria-labelledby="mission-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="mission-title" className="sr-only">
            Mission and vision
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-7 sm:p-8">
              <h3 className="mb-3 font-display text-xl font-bold text-ink">Our Mission</h3>
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">{mission}</p>
            </article>
            <article className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-7 sm:p-8">
              <h3 className="mb-3 font-display text-xl font-bold text-ink">Our Vision</h3>
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">{vision}</p>
            </article>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="border-t border-line bg-paper-2 py-20 sm:py-24" aria-labelledby="what-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="What we do" title="Our services" titleId="what-title" />
          <ul className="grid gap-4 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title} className="flex items-center gap-4 rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-5 font-medium text-ink">
                <span className="font-display text-sm font-bold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal as="section" className="border-t border-line py-20 sm:py-24" aria-labelledby="entity-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h2 id="entity-title" className="font-display text-3xl font-bold text-ink">About the Entity &amp; Team</h2>
            <p className="text-base leading-relaxed text-ink-soft">
              {site.name} is a registered United States media and podcast production company. Founded and led by audio production
              specialist and digital growth strategist {site.founder.name}, our boutique studio operates with a
              focused, hands-on approach. We collaborate directly with independent podcasters, enterprise clients, and
              content networks to manage production pipelines, optimize audio catalogs, and ensure seamless delivery
              across all major streaming services.
            </p>
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 font-display font-bold text-white" aria-hidden="true">
                {site.founder.initials}
              </div>
              <div className="flex flex-col">
                <strong className="text-ink">{site.founder.name}</strong>
                <span className="text-sm text-ink-soft">{site.founder.title}</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-6 sm:p-8">
            <h3 className="mb-4 font-display text-xl font-bold text-ink">Business entity</h3>
            <dl className="divide-y divide-line">
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Legal name</dt>
                <dd className="text-sm text-ink sm:text-right">{site.name}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Entity type</dt>
                <dd className="text-sm text-ink sm:text-right">{site.entityType}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Country</dt>
                <dd className="text-sm text-ink sm:text-right">{site.country}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Registered address</dt>
                <dd className="text-sm text-ink sm:text-right">
                  {site.address.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Email</dt>
                <dd className="text-sm text-ink sm:text-right">
                  <a href={mailto} className="text-brand-600 hover:underline">{site.email}</a>
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Phone</dt>
                <dd className="text-sm text-ink sm:text-right">
                  <a href={tel} className="text-brand-600 hover:underline">{site.phone.display}</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="border-t border-line bg-paper-2 py-20 sm:py-24" aria-labelledby="team-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Our team" title="Meet the team" titleId="team-title" />
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((t) => (
              <Reveal as="article" className="rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-7 text-center" key={t.name}>
                <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full font-display text-lg font-bold ${tints[t.tint % tints.length]}`} aria-hidden="true">
                  {t.initials}
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{t.name}</h3>
                <p className="text-sm text-ink-soft">{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
      <CtaBand />
    </>
  );
}
