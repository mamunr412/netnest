type Props = {
  title: string;
  subtitle?: string;
  updated?: string;
};

export default function PageHero({ title, subtitle, updated }: Props) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {updated && <p className="updated">{updated}</p>}
      </div>
    </section>
  );
}
