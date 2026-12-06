import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { ShowRows } from "@/components/sections/ShowCards";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Podcasts promoted for NETNEST LLC clients: Almost Tomorrow, Jaxon Ember Loves Adventure and Syllabus Survival, each with a Spotify listening link.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero title="Client shows" subtitle="Podcasts we promote for our clients." />
      <section className="py-14 sm:py-20" aria-label="Client shows">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ShowRows />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
