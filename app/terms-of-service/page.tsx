import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/sections/LegalPage";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms governing use of this website and the services of NETNEST LLC: agreement, services, intellectual property, liability, governing law and contact.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service" updated={`Last updated: ${site.legalUpdated}`}>
      <section>
        <h2>1. Agreement to Terms</h2>
        <p>
          By accessing or using this website, you agree to be bound by these Terms of Service. If you disagree with
          any part of these terms, you may not access our website or services.
        </p>
      </section>
      <section>
        <h2>2. Services Provided</h2>
        <p>
          {site.name} provides podcast production, audio engineering, media consulting, and digital distribution/SEO
          management services. Specific service agreements and deliverables are governed by individual client
          contracts.
        </p>
      </section>
      <section>
        <h2>3. Intellectual Property</h2>
        <p>
          All original materials, website design, branding, and proprietary assets on this website are the property of{" "}
          {site.name}. Client audio materials and podcast shows featured on our platform remain the property of their
          respective creators and are displayed under distribution, production, or promotional authorization.
        </p>
      </section>
      <section>
        <h2>4. Billing, Cancellations and Refunds</h2>
        <p>
          Billing, cancellations and refunds are governed by our <Link href="/refund-policy">Refund Policy</Link>.
        </p>
      </section>
      <section>
        <h2>5. Limitation of Liability</h2>
        <p>
          In no event shall {site.name}, its directors, or affiliates be liable for any indirect, incidental, or
          consequential damages resulting from your use of the website or digital media services.
        </p>
      </section>
      <section>
        <h2>6. Governing Law</h2>
        <p>
          These Terms shall be governed and construed in accordance with the laws of the United States and the State
          of registration, without regard to conflict of law provisions.
        </p>
      </section>
      <section>
        <h2>7. Contact Information</h2>
        <p>
          Inquiries regarding these Terms should be sent to <a href={mailto}>{site.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
