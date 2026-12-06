import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/sections/SectionHead";
import ServicesGrid from "@/components/sections/ServicesGrid";

export default function ServicesSection() {
  return (
    <Reveal
      as="section"
      id="services"
      className="scroll-mt-20 border-t border-line bg-paper py-20 sm:py-24"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Core Capabilities"
          title="End-to-End Audio &amp; Show Production"
          titleId="services-title"
          description="We handle the technical, creative, and editorial heavy lifting so brands, executives, and creators can publish consistent, studio-grade shows."
        />
        <ServicesGrid />
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex rounded-xl border border-ink bg-transparent px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-ink hover:text-white"
          >
            All services
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
