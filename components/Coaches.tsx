import Reveal from "./Reveal";
import { COACHES } from "@/lib/site";

export default function Coaches() {
  return (
    <section id="coaches" className="section section-dark">
      <Reveal>
        <p className="eyebrow">Mentor</p>
        <h2 className="section-title">Dibimbing <span className="gold-text">Para Legenda</span></h2>
      </Reveal>
      <div className="grid-3">
        {COACHES.map((c, i) => (
          <Reveal key={c.name} delay={i * 120}>
            <div className="coach" style={{ ["--accent" as string]: c.color }}>
              <div className="avatar">{c.name.split(" ")[1][0]}</div>
              <h3>{c.name}</h3>
              <span className="muted">{c.title}</span>
              <blockquote>&ldquo;{c.quote}&rdquo;</blockquote>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
