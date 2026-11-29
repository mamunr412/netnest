import Reveal from "@/components/Reveal";
import SectionHead from "@/components/sections/SectionHead";
import { whyChooseUs } from "@/lib/content";

export default function WhyChooseUs() {
  return (
    <Reveal as="section" className="section section-alt" aria-labelledby="why-title">
      <div className="container">
        <SectionHead
          eyebrow="Why choose us"
          title="The right partner for your podcast growth"
          titleId="why-title"
          description="Clear plans, honest reporting and promotion that follows platform rules."
        />
        <div className="grid-3">
          {whyChooseUs.map((w) => (
            <Reveal as="article" className="card why-item" key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
