"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/*
  Meet the crew: a pinned section. Scrolling turns through the group shot and each crew member on
  3D cards, while the whole stack tilts from one side to the other (the same card turning move as
  the Pretty Skin demo). Plays for every visitor.
*/
const steps = [
  { tab: "Crew", n: "The whole crew", role: "Four detailers, one van", line: "We bring the water, the power and the polish to your driveway.", img: "crew-group", wide: true },
  { tab: "Marcus", n: "Marcus Reyes", role: "Lead Detailer", line: "Runs every job start to finish.", img: "crew-1", wide: false },
  { tab: "Sofia", n: "Sofia Reyes", role: "Paint Correction", line: "Polishes out swirls panel by panel.", img: "crew-2", wide: false },
  { tab: "Elena", n: "Elena Reyes", role: "Ceramic Coating", line: "Seals the shine for years.", img: "crew-3", wide: false },
  { tab: "Diego", n: "Diego Cruz", role: "Wheels and Interior", line: "Brake dust gone. Cabins spotless.", img: "crew-4", wide: false },
];

export function GwCrew() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const room = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -r.top / room));
      el.style.setProperty("--tilt", `${(-8 + 16 * p).toFixed(2)}deg`);
      const n = Math.min(steps.length - 1, Math.floor(p * steps.length));
      setI((prev) => (prev === n ? prev : n));
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (idx: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const room = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((idx + 0.5) / steps.length) * room, behavior: "smooth" });
  };

  const s = steps[i];

  return (
    <section ref={ref} className="gw-section gw-crew" id="crew" style={{ "--tilt": "-8deg" } as CSSProperties}>
      <div className="gw-crew-stick">
        <div className="gw-wrap gw-cw-grid">
          <div className="gw-cw-text">
            <p className="gw-tag">
              <i>08</i> Meet the crew
            </p>
            <h2 className="gw-title">
              The team that <em>comes to you.</em>
            </h2>
            <div key={s.tab} className="gw-cw-info">
              <b>{s.n}</b>
              <span>{s.role}</span>
              <small>{s.line}</small>
            </div>
            <div className="gw-cw-tabs" role="tablist" aria-label="Crew">
              {steps.map((t, idx) => (
                <button key={t.tab} role="tab" aria-selected={idx === i} onClick={() => go(idx)}>
                  {t.tab}
                </button>
              ))}
            </div>
          </div>
          <div className="gw-cw-stage">
            <div className="gw-cw-stack">
              {steps.map((t, idx) => (
                <div key={t.img} className={`gw-cw-card ${t.wide ? "wide" : "tall"} ${idx === i ? "on" : idx < i ? "past" : ""}`}>
                  <img src={`/images/glossworks/${t.img}.webp`} alt={t.wide ? "The GLOSSWORKS crew in front of the van" : `${t.n}, ${t.role}`} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
            <span className="gw-cw-count" aria-hidden>
              0{i + 1}
            </span>
          </div>
        </div>
        <p className="gw-sample gw-cw-note">Sample crew created for this design demo.</p>
      </div>
    </section>
  );
}
