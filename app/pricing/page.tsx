import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Packages from "@/components/sections/Packages";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Fixed monthly podcast production packages from NETNEST LLC: Starter Edit & Mix, Growth Studio Production and Full-Cycle Branded Podcast, with clearly defined deliverables. Prices in USD, billed monthly.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero title="Pricing" subtitle="Fixed monthly podcast production packages with clear deliverables." />
      <Packages />
    </>
  );
}
