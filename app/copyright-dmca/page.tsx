import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import { addressInline, mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Copyright & DMCA Policy",
  description:
    "Copyright notice and DMCA takedown procedure for NETNEST LLC, including the details to include in a notice and the designated DMCA agent.",
};

export default function CopyrightDmcaPage() {
  return (
    <LegalPage title="Copyright & DMCA Policy">
      <section>
        <h2>1. Copyright Notice</h2>
        <p>
          &copy; {site.year} {site.name}. All Rights Reserved. All website design, text, graphics, and underlying code
          are the intellectual property of {site.name}. Featured podcast episodes, audio recordings, and third-party
          logos belong to their respective copyright holders and are hosted or linked for production, distribution, and
          showcase purposes.
        </p>
      </section>
      <section>
        <h2>2. DMCA Takedown Notice</h2>
        <p>
          {site.name} respects the intellectual property rights of others. If you believe that your copyrighted work
          has been copied or displayed in a way that constitutes copyright infringement, please notify our designated
          agent with the following details:
        </p>
        <ul>
          <li>A description of the copyrighted work you claim has been infringed.</li>
          <li>The specific URL or location on our site where the material is located.</li>
          <li>Your contact information (name, address, phone number, and email address).</li>
          <li>A statement made in good faith that the disputed use is not authorized by the copyright owner.</li>
          <li>
            A statement confirming under penalty of perjury that the information in your notice is accurate and that
            you are authorized to act on behalf of the owner.
          </li>
        </ul>
        <p>
          <strong>Designated DMCA Agent:</strong>
        </p>
        <ul>
          <li>{site.name}</li>
          <li>Attention: Legal &amp; Copyright Department</li>
          <li>
            Email: <a href={mailto}>{site.email}</a>
          </li>
          <li>Address: {addressInline}</li>
        </ul>
      </section>
    </LegalPage>
  );
}
