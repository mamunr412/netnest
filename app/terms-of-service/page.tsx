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
          By engaging {site.name} for podcast production, audio mastering, or digital media publishing services, you
          agree to the following commercial terms.
        </p>
      </section>
      <section>
        <h2>2. Scope of Production Services</h2>
        <p>
          Deliverables are governed by the selected monthly retainer package (Starter Edit, Growth Studio, or Full-Service Brand) or
          custom Statement of Work (SOW), including episode counts, editing turnaround, and RSS publishing.
        </p>
      </section>
      <section>
        <h2>3. Intellectual Property Ownership</h2>
        <p>
          Upon full payment of applicable fees, the client retains 100% ownership and copyright of all finished
          podcast episodes, transcripts, and custom show assets created under their project.
        </p>
      </section>
      <section>
        <h2>4. Client Content Representations</h2>
        <p>
          Clients warrant that raw recordings, guest releases, and third-party audio supplied to {site.name} do not
          infringe upon any copyright, trademark, or publicity rights.
        </p>
      </section>
      <section>
        <h2>5. Billing, Cancellations and Refunds</h2>
        <p>
          Billing, cancellations and refunds are governed by our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.
        </p>
      </section>
      <section>
        <h2>6. Limitation of Liability</h2>
        <p>
          In no event shall {site.name}, its directors, or affiliates be liable for any indirect, incidental, or
          consequential damages resulting from your use of the website or digital media services.
        </p>
      </section>
      <section>
        <h2>7. Governing Law</h2>
        <p>
          These Terms shall be governed and construed in accordance with the laws of the United States and the State
          of registration, without regard to conflict of law provisions.
        </p>
      </section>
      <section>
        <h2>8. Contact Information</h2>
        <p>
          Inquiries regarding these Terms should be sent to <a href={mailto}>{site.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
