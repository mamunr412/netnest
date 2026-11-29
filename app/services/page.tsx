import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/sections/PageHero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Eight podcast marketing services: podcast SEO, content distribution, social clips, guest booking, launch campaigns, analytics, audio engineering and show branding.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Podcast marketing services"
        subtitle="Promotion and audience growth for podcasts on every major platform."
      />
      <section className="section tight-top" aria-label="Services">
        <div className="container">
          <ServicesGrid />
        </div>
      </section>
      <ProcessSteps alt />
      <WhyChooseUs />
      <CtaBand />
    </>
  );
}
