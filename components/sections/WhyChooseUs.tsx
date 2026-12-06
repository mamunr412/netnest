import Reveal from "@/components/Reveal";
import SectionHead from "@/components/sections/SectionHead";
import { whyChooseUs } from "@/lib/content";

export default function WhyChooseUs() {
  return (
    <Reveal as="section" className="border-t border-line py-20 sm:py-24" aria-labelledby="why-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Why choose us"
          title="The right studio for your podcast"
          titleId="why-title"
          description="Clear deliverables, studio-grade audio and distribution that follows platform rules."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((w) => (
            <Reveal
              as="article"
              className={`rounded-2xl border border-line bg-white shadow-sm shadow-navy-950/5 p-7 transition-all hover:border-brand-500/40 hover:shadow-md`}
              key={w.title}
            >
              <h3 className="mb-3 font-display text-xl font-bold text-ink">{w.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
