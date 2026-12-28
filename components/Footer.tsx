import { BRAND, NAV, TAGLINE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/crest.svg" alt="" width={48} height={48} />
        <strong>{BRAND}</strong>
        <span className="muted">{TAGLINE}</span>
      </div>
      <nav>{NAV.map((n) => (<a key={n.href} href={n.href}>{n.label}</a>))}</nav>
      <small>
        &copy; {new Date().getFullYear()} {BRAND}. Mobile Legends: Bang Bang adalah merek dagang
        Moonton. Situs ini bukan afiliasi resmi.
      </small>
    </footer>
  );
}
