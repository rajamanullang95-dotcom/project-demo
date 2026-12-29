import { BRAND, TAGLINE } from "@/lib/site";

export default function Hero() {
  const sparks = Array.from({ length: 28 });
  return (
    <section id="top" className="hero">
      <div className="hero-bg" />
      <div className="hero-rays" />
      <div className="sparks" aria-hidden>
        {sparks.map((_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 9) * 0.7}s`,
              animationDuration: `${7 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">{TAGLINE} &bull; Tanah Papua</p>
          <h1>
            Bangkit Menjadi <span className="gold-text">Raja Arena</span> Top Global Papua
          </h1>
          <p className="lead">
            {BRAND} melatih pemain Mobile Legends dari nol hingga Mythical Glory lewat kelas
            eksklusif <strong>Minsitthar</strong> dan <strong>Silvanna</strong>.
          </p>
          <div className="hero-cta">
            <a href="#join" className="btn">Daftar Kelas Perdana</a>
            <a href="#programs" className="btn btn-ghost">Lihat Program</a>
          </div>
        </div>

        <div className="hero-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="card-hero c1" src="/assets/hero-minsitthar.jpg" alt="Minsitthar" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="card-hero c2" src="/assets/hero-silvanna.jpg" alt="Silvanna" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="crest-float" src="/assets/crest.svg" alt="" />
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll">&#8964;</a>
    </section>
  );
}
