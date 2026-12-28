import Reveal from "./Reveal";
import { STORIES } from "@/lib/site";

export default function Stories() {
  return (
    <section id="stories" className="section">
      <Reveal>
        <p className="eyebrow">Kisah Alumni</p>
        <h2 className="section-title">Mereka Sudah <span className="gold-text">Naik Takhta</span></h2>
      </Reveal>
      <div className="grid-3">
        {STORIES.map((s, i) => (
          <Reveal key={s.name} delay={i * 120}>
            <figure className="panel story">
              <blockquote>{s.text}</blockquote>
              <figcaption><strong>{s.name}</strong> &bull; {s.city}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
