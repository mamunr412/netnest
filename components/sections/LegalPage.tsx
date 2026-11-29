import PageHero from "@/components/sections/PageHero";

type Props = {
  title: string;
  updated?: string;
  children: React.ReactNode;
};

/** Shared shell for the three legal pages: hero plus a prose column. */
export default function LegalPage({ title, updated, children }: Props) {
  return (
    <>
      <PageHero title={title} updated={updated} />
      <section className="section tight-top" aria-label={title}>
        <div className="container">
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  );
}
