import Reveal from "./Reveal";
import { PROGRAMS } from "@/lib/site";

const IMG: Record<string, string> = {
  minsitthar: "/assets/hero-minsitthar.svg",
  silvanna: "/assets/hero-silvanna.svg",
  duo: "/assets/hero-duo.svg",
};

export default function Programs() {
  return (
    <section id="programs" className="section section-dark">
      <Reveal>
        <p className="eyebrow">Program Unggulan</p>
        <h2 className="section-title">Pilih <span className="gold-text">Jalur Hero</span> Anda</h2>
      </Reveal>
      <div className="grid-3">
        {PROGRAMS.map((p, i) => (
          <Reveal key={p.id} delay={i * 140}>
            <article
              className="program"
              style={{ ["--accent" as string]: p.accent, ["--glow" as string]: p.glow }}
            >
              <div className="program-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG[p.id]} alt={p.hero} />
                <span className="role">{p.role}</span>
              </div>
              <div className="program-body">
                <h3>{p.title}</h3>
                <p className="muted">{p.tagline}</p>
                <ul>
                  {p.modules.map((m) => (<li key={m}>{m}</li>))}
                </ul>
                <div className="program-foot">
                  <span>Level: {p.level}</span>
                  <a href="#join" className="btn btn-sm">Ikuti Kelas</a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
