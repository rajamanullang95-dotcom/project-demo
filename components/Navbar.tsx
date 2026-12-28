"use client";
import { useEffect, useState } from "react";
import { BRAND, NAV } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-solid" : ""}`}>
      <a href="#top" className="nav-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/crest.svg" alt="" width={36} height={36} />
        <span>{BRAND}</span>
      </a>
      <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={`nav-links ${open ? "open" : ""}`}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
        <a href="#join" className="btn btn-sm" onClick={() => setOpen(false)}>Gabung Sekarang</a>
      </nav>
    </header>
  );
}
