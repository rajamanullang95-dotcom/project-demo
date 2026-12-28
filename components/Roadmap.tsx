import Reveal from "./Reveal";
import { ROADMAP } from "@/lib/site";

export default function Roadmap() {
  return (
    <section id="roadmap" className="section">
      <Reveal>
        <p className="eyebrow">Jalur Juara</p>
        <h2 className="section-title">Dari Warrior ke <span className="gold-text">Top Global Papua</span></h2>
      </Reveal>
      <ol className="roadmap">
        {ROADMAP.map((r, i) => (
          <Reveal key={r.step} delay={i * 100}>
            <li>
              <span className="step">{r.step}</span>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <em>Target rank: {r.tag}</em>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
