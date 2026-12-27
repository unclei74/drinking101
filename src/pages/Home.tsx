import React from "react";
import { SITE, BASE } from "../data";

export default function Home() {
  return (
    <main>
      <section className="hero" aria-label="Hero">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${BASE.heroWebp})` }}
          role="img"
          aria-label="Bar illustration background"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>{SITE.headline}</h1>
          <p className="hero-lead">{SITE.introTop}</p>
          <div className="divider" />
          <p className="hero-body">{SITE.body}</p>

          <div className="cta-row" aria-label="Primary actions">
            <a className="btn" href="/what-is">What Is</a>
            <a className="btn" href="/how-to">How To</a>
            <a className="btn" href="/where-is">Where Is</a>
          </div>
        </div>
      </section>
    </main>
  );
}
