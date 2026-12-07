import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ServicesSection from "@/components/sections/ServicesSection";
import FeaturedSection from "@/components/sections/FeaturedSection";
import Packages from "@/components/sections/Packages";
import AboutContact from "@/components/sections/AboutContact";

export const metadata: Metadata = {
  title: { absolute: "NETNEST LLC — Full-Service Podcast Production & Audio Studio" },
  description:
    "NETNEST LLC is a US-registered Podcast Production & Digital Media Studio offering end-to-end production, audio engineering and mastering, and multi-platform distribution for brands and creators.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <FeaturedSection />
      <Packages />
      <AboutContact />
    </>
  );
}
