import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ServicesSection from "@/components/sections/ServicesSection";
import FeaturedSection from "@/components/sections/FeaturedSection";
import Packages from "@/components/sections/Packages";
import AboutContact from "@/components/sections/AboutContact";

export const metadata: Metadata = {
  title: { absolute: "NETNEST LLC | Podcast Marketing & Promotion Agency" },
  description:
    "NETNEST LLC is a US podcast marketing and promotion agency helping podcasters grow on Spotify, Apple Podcasts, YouTube and social media with organic, data-driven promotion.",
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
