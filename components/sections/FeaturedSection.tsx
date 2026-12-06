import Link from "next/link";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/sections/Eyebrow";
import FeaturedShows from "@/components/sections/FeaturedShows";

export default function FeaturedSection() {
  return (
    <Reveal
      as="section"
      id="featured-work"
      className="scroll-mt-20 border-t border-line bg-paper-2 py-20 sm:py-24"
      aria-labelledby="featured-work-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow tone="navy">Studio Portfolio</Eyebrow>
            <h2 id="featured-work-title" className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              Featured Podcast Productions
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm text-ink-soft sm:text-base">
              Example productions showcasing our vocal clarity, cinematic scoring, and narrative pacing.
            </p>
            <Link href="/portfolio" className="mt-2 inline-block text-sm font-semibold text-brand-600 hover:underline">
              View all featured work
            </Link>
          </div>
        </div>
        <FeaturedShows />
      </div>
    </Reveal>
  );
}
