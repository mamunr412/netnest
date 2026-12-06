import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/sections/PageHero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Four core production services: end-to-end production, audio engineering and mastering, multi-platform distribution, and podcast SEO.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Podcast production services"
        subtitle="Four core production services: end-to-end production, audio engineering and mastering, multi-platform distribution, and podcast SEO."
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
