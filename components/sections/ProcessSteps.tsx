import Reveal from "@/components/Reveal";
import SectionHead from "@/components/sections/SectionHead";
import { process } from "@/lib/content";

export default function ProcessSteps({ alt = false }: { alt?: boolean }) {
  return (
    <Reveal as="section" className={`section${alt ? " section-alt" : ""}`} aria-labelledby="process-title">
      <div className="container">
        <SectionHead eyebrow="Process" title="How we promote a show" titleId="process-title" />
        <ol className="timeline" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {process.map((p, i) => (
            <li className="step" key={p.title}>
              <div className="step-dot" aria-hidden="true">
                {i + 1}
              </div>
              <span className="step-label">Step {i + 1}:</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
