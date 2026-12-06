import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function CtaBand() {
  return (
    <Reveal as="section" className="bg-paper py-20 sm:py-24" aria-labelledby="cta-title">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-navy-900 px-6 py-12 text-center sm:px-12">
          <h2 id="cta-title" className="font-display text-3xl font-bold text-white sm:text-4xl">
            Ready to grow your podcast?
          </h2>
          <p className="mx-auto mb-8 mt-3 max-w-xl text-white/80">
            Tell us about your show and we&apos;ll reply with a production plan.
          </p>
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/20 transition-all hover:bg-brand-700"
          >
            Talk to us
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
