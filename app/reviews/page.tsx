import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/sections/PageHero";
import ReviewCards from "@/components/sections/ReviewCards";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Nine client reviews from podcast hosts and producers on listing optimization, launch planning, social clips, guest booking and monthly reporting.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero title="Client reviews" subtitle="What podcasters say about working with NETNEST LLC." />
      <section className="py-14 sm:py-20" aria-labelledby="reviews-list-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="reviews-list-title" className="sr-only">
            Client reviews
          </h2>
          <ReviewCards />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
