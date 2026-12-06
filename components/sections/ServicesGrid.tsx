import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";

const icons = [
  "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
  "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
];

export default function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
      {services.map((s, i) => {
        const indigo = i % 2 === 0;
        return (
          <Reveal
            as="article"
            key={s.title}
            className={`rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-7 transition-all sm:p-8 hover:border-brand-500/40 hover:shadow-md`}
          >
            <div
              className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl border ${indigo ? "border-navy-900/10 bg-navy-50 text-navy-900" : "border-brand-500/20 bg-brand-50 text-brand-600"}`}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons[i % icons.length]} />
              </svg>
            </div>
            <h3 className="mb-3 font-display text-xl font-bold text-ink">{s.title}</h3>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">{s.text}</p>
          </Reveal>
        );
      })}
    </div>
  );
}
