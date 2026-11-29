import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/sections/PageHero";
import SectionHead from "@/components/sections/SectionHead";
import { mission, services, team, vision } from "@/lib/content";
import { mailto, site, tel } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About NETNEST LLC, a registered US digital media agency led by Shariear Mahabub Shipon: mission, vision, services, business entity details and team.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Empowering Voices Through Digital Audio Excellence" />
      <Reveal as="section" className="section tight-top" aria-labelledby="mission-title">
        <div className="container">
          <h2 id="mission-title" className="sr-only">
            Mission and vision
          </h2>
          <div className="grid-2">
            <article className="card mv-card">
              <h3>Our Mission</h3>
              <p>{mission}</p>
            </article>
            <article className="card mv-card">
              <h3>Our Vision</h3>
              <p>{vision}</p>
            </article>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="section section-alt" aria-labelledby="what-title">
        <div className="container">
          <SectionHead eyebrow="What we do" title="Our services" titleId="what-title" />
          <ul className="svc-list">
            {services.map((s, i) => (
              <li key={s.title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal as="section" className="section" aria-labelledby="entity-title">
        <div className="container entity-grid">
          <div className="entity-copy">
            <h2 id="entity-title">About the Entity &amp; Team</h2>
            <p>
              {site.name} is a registered United States digital media agency. Founded and led by audio production
              specialist and digital growth strategist {site.founder.name}, our boutique studio operates with a
              focused, hands-on approach. We collaborate directly with independent podcasters, enterprise clients, and
              content networks to manage production pipelines, optimize audio catalogs, and ensure seamless delivery
              across all major streaming services.
            </p>
            <div className="person-card">
              <div className="avatar" aria-hidden="true">
                {site.founder.initials}
              </div>
              <div>
                <strong>{site.founder.name}</strong>
                <span>{site.founder.title}</span>
              </div>
            </div>
          </div>
          <div className="entity-table">
            <h3>Business entity</h3>
            <dl>
              <div className="row">
                <dt>Legal name</dt>
                <dd>{site.name}</dd>
              </div>
              <div className="row">
                <dt>Entity type</dt>
                <dd>{site.entityType}</dd>
              </div>
              <div className="row">
                <dt>Country</dt>
                <dd>{site.country}</dd>
              </div>
              <div className="row">
                <dt>Registered address</dt>
                <dd>
                  {site.address.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="row">
                <dt>Email</dt>
                <dd>
                  <a href={mailto}>{site.email}</a>
                </dd>
              </div>
              <div className="row">
                <dt>Phone</dt>
                <dd>
                  <a href={tel}>{site.phone.display}</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="section section-alt" aria-labelledby="team-title">
        <div className="container">
          <SectionHead eyebrow="Our team" title="Meet the team" titleId="team-title" />
          <div className="grid-3">
            {team.map((t) => (
              <Reveal as="article" className="card team-card" key={t.name}>
                <div className={`avatar tint-${t.tint}`} aria-hidden="true">
                  {t.initials}
                </div>
                <h3>{t.name}</h3>
                <p>{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
      <CtaBand />
    </>
  );
}
