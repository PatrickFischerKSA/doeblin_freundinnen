"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [name, setName] = useState("");

  function begin(event: FormEvent) {
    event.preventDefault();
    const displayName = name.trim() || "Lernende Person";
    window.localStorage.setItem("doeblin-reader-name", displayName);
    window.location.href = "/open";
  }

  return (
    <main className="landing">
      <div className="landing-backdrop" aria-hidden="true" />
      <section className="hero-card">
        <p className="eyebrow">Digitale Lernlandschaft · Alfred Döblin</p>
        <h1>Die beiden Freundinnen und ihr Giftmord</h1>
        <p className="lead">
          Zwanzig eng geführte Lektionen verbinden Textarbeit, Forensik, Chemie,
          Rechtswissenschaft, Geschichte und queere Forschung zur Weimarer Republik.
        </p>
        <div className="feature-grid">
          <article><strong>20 Lektionen</strong><span>Passagennahe Aufgaben und sofortige Rückmeldung</span></article>
          <article><strong>Originaltext</strong><span>PDF und Seitenbezüge direkt im Reader</span></article>
          <article><strong>Forschungsdossiers</strong><span>Kontext, Quellen und interdisziplinäre Linsen</span></article>
        </div>
        <form className="access-card" onSubmit={begin}>
          <label htmlFor="displayName">Name oder Kürzel</label>
          <div className="access-row">
            <input id="displayName" value={name} onChange={(event) => setName(event.target.value)} placeholder="z. B. LF" autoComplete="name" />
            <button type="submit">Lernlandschaft öffnen</button>
          </div>
          <small>Dein Arbeitsstand wird ausschließlich in diesem Browser gespeichert.</small>
        </form>
      </section>
    </main>
  );
}
