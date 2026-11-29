import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import Hero from "@/components/sections/Hero";
import TrustBadges from "@/components/sections/TrustBadges";
import Ticker from "@/components/sections/Ticker";
import AboutPreview from "@/components/sections/AboutPreview";
import SectionHead from "@/components/sections/SectionHead";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import { ShowCards } from "@/components/sections/ShowCards";
import ReviewCards from "@/components/sections/ReviewCards";

export const metadata: Metadata = {
  title: { absolute: "NETNEST LLC | Podcast Marketing & Promotion Agency" },
  description:
    "NETNEST LLC is a US podcast marketing and promotion agency helping podcasters grow on Spotify, Apple Podcasts, YouTube and social media with organic, data-driven promotion.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <Ticker />
      <AboutPreview />
      <Reveal as="section" className="section section-alt" aria-labelledby="services-title">
        <div className="container">
          <SectionHead
            eyebrow="Services"
            title="Podcast marketing services"
            titleId="services-title"
            description="Everything you need to grow your podcast audience and build a thriving show."
            action={
              <Link className="btn btn-ghost" href="/services">
                All services
              </Link>
            }
          />
          <ServicesGrid />
        </div>
      </Reveal>
      <ProcessSteps />
      <WhyChooseUs />
      <Reveal as="section" className="section" aria-labelledby="portfolio-title">
        <div className="container">
          <SectionHead
            eyebrow="Portfolio"
            title="Client shows"
            titleId="portfolio-title"
            description="Podcasts we promote for our clients."
            action={
              <Link className="btn btn-ghost" href="/portfolio">
                View portfolio
              </Link>
            }
          />
          <ShowCards />
        </div>
      </Reveal>
      <Reveal as="section" className="section section-alt" aria-labelledby="reviews-title">
        <div className="container">
          <SectionHead
            eyebrow="Reviews"
            title="What clients say"
            titleId="reviews-title"
            action={
              <Link className="btn btn-ghost" href="/reviews">
                Read all reviews
              </Link>
            }
          />
          <ReviewCards limit={3} />
        </div>
      </Reveal>
      <CtaBand />
    </>
  );
}
