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
      <section className="section tight-top" aria-label="Client shows">
        <div className="container">
          <ShowRows />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
