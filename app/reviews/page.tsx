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
      <section className="section tight-top" aria-labelledby="reviews-list-title">
        <div className="container">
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
