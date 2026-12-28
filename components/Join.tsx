"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import { PROGRAMS } from "@/lib/site";

export default function Join() {
  const [sent, setSent] = useState(false);

  return (
    <section id="join" className="section join">
      <Reveal>
        <p className="eyebrow">Pendaftaran</p>
        <h2 className="section-title">Rebut <span className="gold-text">Kursi Perdana</span></h2>
        <p className="section-lead">Kuota terbatas per angkatan. Isi formulir dan tim kami akan menghubungi Anda.</p>
      </Reveal>
      <Reveal delay={120}>
        {sent ? (
          <div className="panel thanks">
            <h3 className="gold-text">Pendaftaran diterima!</h3>
            <p>Terima kasih, sampai jumpa di arena.</p>
          </div>
        ) : (
          <form
            className="panel form"
            onSubmit={(e) => {
              e.preventDefault();
              // Demo: belum terhubung ke backend.
              setSent(true);
            }}
          >
            <label>Nama Lengkap<input required name="name" placeholder="Nama Anda" /></label>
            <label>Kota<input required name="city" placeholder="Jayapura" /></label>
            <label>ID Mobile Legends<input required name="mlid" placeholder="12345678 (1234)" /></label>
            <label>Program
              <select name="program" defaultValue={PROGRAMS[0].id}>
                {PROGRAMS.map((p) => (<option key={p.id} value={p.id}>{p.title}</option>))}
              </select>
            </label>
            <button className="btn" type="submit">Kirim Pendaftaran</button>
          </form>
        )}
      </Reveal>
    </section>
  );
}
