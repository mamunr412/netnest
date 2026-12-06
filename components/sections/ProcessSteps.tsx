import Reveal from "@/components/Reveal";
import SectionHead from "@/components/sections/SectionHead";
import { process } from "@/lib/content";

export default function ProcessSteps({ alt = false }: { alt?: boolean }) {
  return (
    <Reveal
      as="section"
      className={`border-t border-line py-20 sm:py-24 ${alt ? "bg-paper-2" : "bg-paper"}`}
      aria-labelledby="process-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Process" title="How we promote a show" titleId="process-title" />
        <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <li className="rounded-2xl border border-line bg-white p-6 shadow-sm shadow-navy-950/5 transition-all hover:border-brand-500/40 hover:shadow-md" key={p.title}>
              <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 font-display font-bold text-white shadow-lg shadow-navy-900/20"
                aria-hidden="true"
              >
                {i + 1}
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">Step {i + 1}</span>
              <h3 className="mb-2 mt-1 font-display text-lg font-bold text-ink">{p.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
