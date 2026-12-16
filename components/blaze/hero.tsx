"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { PHONE, TEL } from "./data";

const DROPS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53 + 11) % 96,
  delay: ((i * 29) % 14) / 10,
  size: 4 + ((i * 7) % 7),
}));

/*
  Scroll-scrubbed wash. The page scrolls while the stage stays pinned. The clean photo
  is revealed by a slanted edge that moves from the pressure washer side to the left.
*/
export function BzHero() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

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
      const wash = Math.min(1, Math.max(0, (p - 0.04) / 0.8));
      s.style.setProperty("--p", p.toFixed(4));
      s.style.setProperty("--s", (112 - wash * 124).toFixed(3));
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
    <section ref={wrap} className="bz-hero" id="top">
      <div ref={stage} className="bz-stage" style={{ "--p": 0, "--s": 112 } as CSSProperties}>
        <div className="bz-photo bz-photo-dirty" role="img" aria-label="A dirty, algae covered driveway" />
        <div className="bz-photo bz-photo-clean" role="img" aria-label="The same driveway after a pressure wash" />

        <div className="bz-edge" aria-hidden>
          <i className="bz-edge-mist" />
          <i className="bz-edge-line" />
          <span className="bz-drops">
            {DROPS.map((d, i) => (
              <b
                key={i}
                style={{
                  left: `${d.left}%`,
                  top: `${d.top}%`,
                  width: d.size,
                  height: d.size,
                  animationDelay: `${d.delay}s`,
                }}
              />
            ))}
          </span>
        </div>

        <div className="bz-scrim" />

        <div className="bz-copy">
          <p className="bz-eyebrow">
            <span /> Blaze Pressure Co. &middot; Tampa Bay, Florida
          </p>
          <h1 className="bz-heads">
            <span className="bz-h bz-h-a">
              Is that your <em>driveway?</em>
            </span>
            <span className="bz-h bz-h-b">
              Blasted <em>clean.</em>
            </span>
          </h1>
          <p className="bz-lede">
            Driveways, houses, roofs, decks and pool cages. Washed by a local crew, priced up front, guaranteed.
          </p>
          <div className="bz-cta">
            <a className="bz-btn bz-btn-fire" href="#quote">
              <span>Get a free quote</span>
            </a>
            <a className="bz-btn bz-btn-ghost" href={`tel:${TEL}`}>
              <span>Call {PHONE}</span>
            </a>
          </div>
        </div>

        <div className="bz-hint" aria-hidden>
          <span>Scroll to wash</span>
          <i />
        </div>
      </div>
    </section>
  );
}
