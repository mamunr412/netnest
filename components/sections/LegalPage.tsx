import PageHero from "@/components/sections/PageHero";

type Props = {
  title: string;
  updated?: string;
  children: React.ReactNode;
};

/** Shared shell for the three legal pages: hero plus a dark prose column. */
export default function LegalPage({ title, updated, children }: Props) {
  return (
    <>
      <PageHero title={title} updated={updated} />
      <section className="py-14 sm:py-20" aria-label={title}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="legal-prose rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-6 sm:p-10">{children}</div>
        </div>
      </section>
    </>
  );
}
