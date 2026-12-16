"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { PHONE, TEL, stages } from "./data";

/*
  Scroll scrubbed shine. The page scrolls while the stage stays pinned. A crisp clean photo is
  revealed over the same car in mud by a moving shine beam that follows the visitor's finger or wheel.
*/
export function GwHero() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;

    const calc = () => {
      raf = 0;
      const w = wrap.current;
      const s = stage.current;
      if (!w || !s) return;
      const r = w.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, total > 0 ? -r.top / total : 0));
      const shine = Math.min(1, Math.max(0, (p - 0.05) / 0.82));
      const pct = Math.round(shine * 100);
      s.style.setProperty("--s", shine.toFixed(4));
      s.style.setProperty("--p", p.toFixed(4));
      s.style.setProperty("--w", `${(shine * 120 - 10).toFixed(2)}%`);
      s.dataset.stage = String(pct < 12 ? 0 : pct < 50 ? 1 : pct < 92 ? 2 : 3);
      if (num.current) num.current.textContent = String(pct).padStart(2, "0");
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };

    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={wrap} className="gw-hero" id="top">
      <div ref={stage} className="gw-stage" data-stage="0" style={{ "--s": 0, "--p": 0 } as CSSProperties}>
        <div className="gw-glow" aria-hidden />

        <div className="gw-head">
          <p className="gw-eyebrow">
            <span /> Mobile detailing &middot; Phoenix Valley, Arizona
          </p>
          <h1 className="gw-h1">
            <span className="gw-h1-a">Mud in.</span>
            <span className="gw-h1-b">Mirror out.</span>
          </h1>
          <p className="gw-lede">
            We bring the van, the water and the power to your driveway. Scroll and watch one car go from caked mud to a
            showroom shine.
          </p>
        </div>

        <div className="gw-card">
          <div className="gw-card-frame">
            <img className="gw-lay gw-lay-dirty" src="/images/glossworks/muddy.webp" alt="" fetchPriority="high" decoding="async" />
            <img
              className="gw-lay gw-lay-clean"
              src="/images/glossworks/clean.webp"
              alt="A muddy performance sedan being polished to a mirror finish as you scroll"
              decoding="async"
            />
            <i className="gw-beam" aria-hidden />
            <i className="gw-glare" aria-hidden />
          </div>
        </div>

        <div className="gw-hud">
          <div className="gw-meter">
            <p className="gw-meter-k">Shine level</p>
            <p className="gw-meter-n">
              <b ref={num}>00</b>
              <i>%</i>
            </p>
            <div className="gw-bar" aria-hidden>
              <span />
            </div>
            <ol className="gw-stages">
              {stages.map((s, i) => (
                <li key={s} className={`gw-stg gw-stg-${i}`}>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="gw-hero-cta">
            <a className="gw-btn gw-btn-chrome" href="#book">
              <span>Book a detail</span>
            </a>
            <a className="gw-btn gw-btn-line" href="#estimate">
              <span>Price check</span>
            </a>
            <a className="gw-hero-phone" href={`tel:${TEL}`}>
              {PHONE}
            </a>
          </div>
        </div>

        <div className="gw-hint" aria-hidden>
          <span>Scroll to polish</span>
          <i />
        </div>
      </div>
    </section>
  );
}
