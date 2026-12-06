type Props = {
  title: string;
  subtitle?: string;
  updated?: string;
};

export default function PageHero({ title, subtitle, updated }: Props) {
  return (
    <section className="hero-glow border-b border-line pb-14 pt-16 sm:pb-20 sm:pt-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="gradient-text mx-auto font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-base text-ink-soft sm:text-lg">{subtitle}</p>}
        {updated && <p className="mt-4 text-sm text-brand-600">{updated}</p>}
      </div>
    </section>
  );
}
