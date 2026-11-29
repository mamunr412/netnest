import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";

export default function ServicesGrid() {
  return (
    <div className="grid-4">
      {services.map((s, i) => (
        <Reveal as="article" className="card" key={s.title}>
          <span className="card-num" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
