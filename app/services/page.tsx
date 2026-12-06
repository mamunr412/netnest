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
      <section className="py-14 sm:py-20" aria-label="Services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesGrid />
        </div>
      </section>
      <ProcessSteps alt />
      <WhyChooseUs />
      <CtaBand />
    </>
  );
}
