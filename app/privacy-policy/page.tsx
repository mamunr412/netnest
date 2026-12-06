import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import { addressInline, mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NETNEST LLC collects, uses and protects personal data and usage data when you use this website or contact us.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated={`Last updated: ${site.legalUpdated}`}>
      <section>
        <h2>1. Introduction</h2>
        <p>
          {site.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is
          committed to protecting personal and business information shared through our website and production
          onboarding portal.
        </p>
      </section>
      <section>
        <h2>2. Information We Collect</h2>
        <p>
          We collect contact and billing details voluntarily provided by clients, including full name, company name,
          email address, phone number, audio/video source files, and billing information processed securely via
          Stripe.
        </p>
        <ul>
          <li>
            <strong>Usage Data:</strong> We may collect information on how the website is accessed and used (such as
            IP address, browser type, pages visited, and time spent).
          </li>
        </ul>
      </section>
      <section>
        <h2>3. How We Use Information</h2>
        <p>
          Information is used strictly to deliver contracted podcast editing, sound engineering, RSS distribution
          services, issue invoices, and provide client support. We never sell or rent client data to third parties.
        </p>
      </section>
      <section>
        <h2>4. Payment Security</h2>
        <p>
          All credit card and ACH transactions are encrypted and processed directly by PCI-DSS Level 1 compliant
          payment processors (Stripe). {site.name} does not store raw payment card numbers on its servers.
        </p>
      </section>
      <section>
        <h2>5. Contact Us</h2>
        <p>
          For privacy inquiries or data deletion requests, contact <a href={mailto}>{site.email}</a>.
        </p>
        <ul>
          <li>
            Email: <a href={mailto}>{site.email}</a>
          </li>
          <li>Business Entity: {site.name}</li>
          <li>Address: {addressInline}</li>
        </ul>
      </section>
    </LegalPage>
  );
}
