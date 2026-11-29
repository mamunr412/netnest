import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/sections/PageHero";
import { mailto, site, tel } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NETNEST LLC about podcast promotion: registered office in Kalispell, MT, email, phone and WhatsApp, plus a message form that opens your email app.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's talk about your podcast"
        subtitle="Tell us about your show and goals, and we'll get back to you by email."
      />
      <section className="section tight-top" aria-label="Contact details and form">
        <div className="container contact-grid">
          <ul className="info-list">
            <li>
              <h2>Registered office</h2>
              <p>
                {site.address.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </li>
            <li>
              <h2>Email</h2>
              <a href={mailto}>{site.email}</a>
            </li>
            <li>
              <h2>Phone &amp; WhatsApp</h2>
              <a href={tel}>{site.phone.display}</a>
            </li>
            <li>
              <h2>Legal entity</h2>
              <p>{site.name}</p>
            </li>
          </ul>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
