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
          {site.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates this website. This Privacy
          Policy informs you of our policies regarding the collection, use, and disclosure of personal data when you
          use our service and the choices you have associated with that data.
        </p>
      </section>
      <section>
        <h2>2. Information Collection and Use</h2>
        <p>We collect several different types of information for various purposes to provide and improve our service to you:</p>
        <ul>
          <li>
            <strong>Personal Data:</strong> While using our website or contacting us, we may ask you to provide
            certain personally identifiable information, such as your email address, name, phone number, and mailing
            address.
          </li>
          <li>
            <strong>Usage Data:</strong> We may collect information on how the website is accessed and used (such as
            IP address, browser type, pages visited, and time spent).
          </li>
        </ul>
      </section>
      <section>
        <h2>3. Use of Data</h2>
        <p>{site.name} uses the collected data to:</p>
        <ul>
          <li>Provide customer support and respond to inquiries.</li>
          <li>Deliver requested podcast production and media services.</li>
          <li>Maintain technical security and improve website functionality.</li>
        </ul>
      </section>
      <section>
        <h2>4. Data Protection &amp; Security</h2>
        <p>
          The security of your data is important to us, and we implement commercially acceptable administrative and
          technical measures to protect your personal information. We do not sell, rent, or trade your personal
          information to third parties.
        </p>
      </section>
      <section>
        <h2>5. Contact Us</h2>
        <p>If you have questions about this Privacy Policy, please contact us at:</p>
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
