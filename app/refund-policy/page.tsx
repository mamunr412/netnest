import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import { addressInline, mailto, site, tel } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and cancellation terms for NETNEST LLC monthly podcast production packages: cancellation notice, undelivered work, how to request a refund and contact.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund & Cancellation Policy" updated={`Last updated: ${site.legalUpdated}`}>
      <section>
        <h2>1. Overview</h2>
        <p>
          {site.name} maintains clear, milestone-based billing and refund terms for all monthly podcast production
          retainers and custom studio projects.
        </p>
      </section>
      <section>
        <h2>2. Monthly Retainers &amp; Cancellation</h2>
        <p>
          Monthly production retainers may be cancelled at any time with 14 days&apos; written notice. Cancellation
          takes effect at the end of the current billing cycle; no partial-month refunds are issued for work already
          scheduled or delivered.
        </p>
      </section>
      <section>
        <h2>3. Undelivered Work</h2>
        <p>
          If we are unable to deliver contracted episodes within the agreed turnaround, clients may request a
          pro-rated refund for the undelivered portion within 30 days of the billing date.
        </p>
      </section>
      <section>
        <h2>4. How to Request a Refund</h2>
        <p>
          Email <a href={mailto}>{site.email}</a> with your invoice number. Approved refunds are returned to the
          original payment method within 5&ndash;10 business days.
        </p>
      </section>
      <section>
        <h2>5. Contact Information</h2>
        <p>
          {site.name}, {addressInline}. Email: <a href={mailto}>{site.email}</a>. Phone:{" "}
          <a href={tel}>{site.phone.display}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
