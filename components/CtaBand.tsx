import Link from "next/link";
import Reveal from "@/components/Reveal";
import { addressInline, mailto, site, tel } from "@/lib/site";

export default function CtaBand() {
  return (
    <Reveal as="section" className="cta on-dark" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-inner">
          <h2 id="cta-title">Ready to grow your podcast?</h2>
          <p className="lead">Tell us about your show and we&apos;ll reply with a promotion plan.</p>
          <div className="btn-row">
            <Link className="btn btn-primary" href="/contact">
              Talk to us
            </Link>
            <a className="btn btn-light" href={site.whatsapp} target="_blank" rel="noopener">
              Chat on WhatsApp
            </a>
          </div>
          <div className="cta-contacts">
            <a href={mailto}>{site.email}</a>
            <a href={tel}>{site.phone.display}</a>
            <span>{addressInline}</span>
            <span className="name">{site.name}</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
