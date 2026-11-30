import Link from "next/link";
import Reveal from "@/components/Reveal";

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
          </div>
        </div>
      </div>
    </Reveal>
  );
}
