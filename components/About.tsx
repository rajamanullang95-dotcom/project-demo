import Reveal from "./Reveal";
import { BRAND } from "@/lib/site";

const PILLARS = [
  { icon: "⚔", title: "Kurikulum Terstruktur", text: "Modul bertahap dari fundamental hingga strategi turnamen." },
  { icon: "♛", title: "Mentor Berpengalaman", text: "Dibimbing pemain kompetitif dan analis replay profesional." },
  { icon: "✦", title: "Komunitas Papua", text: "Satu rumah bagi gamer dari Sorong hingga Merauke." },
];

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <p className="eyebrow">Tentang Kami</p>
        <h2 className="section-title">Akademi Para <span className="gold-text">Penakluk Land of Dawn</span></h2>
        <p className="section-lead">
          {BRAND} adalah sekolah Mobile Legends pertama di Papua yang berfokus mencetak pemain
          berprestasi. Kami percaya bakat besar lahir dari timur Indonesia, tinggal diarahkan dengan
          metode yang tepat.
        </p>
      </Reveal>
      <div className="grid-3">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 120}>
            <div className="panel">
              <div className="icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
