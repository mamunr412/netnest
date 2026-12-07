import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import { addressInline, mailto, site, tel } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and cancellation terms for NETNEST LLC podcast production services: full refunds before production, partial refunds, non-refundable deliverables, monthly retainers, revisions and how to request a refund.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund & Cancellation Policy" updated="Last Updated: December 6, 2026">
      <section>
        <p>
          At NETNEST LLC, we are committed to delivering high-quality podcast production, audio engineering, and digital
          media services. Because our services involve dedicated creative labor and customized digital production, our
          refund and cancellation terms are as follows:
        </p>
      </section>
      <section>
        <h2>1. Eligibility for a Full Refund (Before Production Begins)</h2>
        <p>
          Clients may request a 100% full refund within 48 hours of payment, provided our production team has not yet
          commenced work on the project.
        </p>
      </section>
      <section>
        <h2>2. Partial Refunds (Work in Progress)</h2>
        <p>
          If a cancellation request is made after production has started but prior to final delivery, NETNEST LLC will
          calculate the completed portion and issue a partial refund for the remaining unutilized balance, minus a 15%
          administrative fee.
        </p>
      </section>
      <section>
        <h2>3. Non-Refundable Services</h2>
        <p>
          Once audio files, edited episodes, branding assets, or distribution setups have been delivered or published,
          payments for those completed deliverables are non-refundable. Third-party expenses (hosting fees, licensed
          music, paid placements) are also non-refundable.
        </p>
      </section>
      <section>
        <h2>4. Monthly Retainers &amp; Subscriptions</h2>
        <p>
          Clients may cancel ongoing monthly packages by providing written notice at least 7 days prior to the next
          billing cycle. No partial refunds are issued for unused days within an active cycle.
        </p>
      </section>
      <section>
        <h2>5. Revisions</h2>
        <p>
          If a delivered asset does not meet agreed specifications, clients are entitled to up to two (2) rounds of
          revisions at no additional cost within 7 days of delivery.
        </p>
      </section>
      <section>
        <h2>6. Contact for Refunds</h2>
        <p>
          Email <a href={mailto}>{site.email}</a> with your invoice number. Approved refunds are processed within 5 to 10
          business days.
        </p>
      </section>
      <section>
        <p>
          {site.name} | {addressInline} | Phone: <a href={tel}>{site.phone.display}</a>
        </p>
      </section>
    </LegalPage>
  );
}
