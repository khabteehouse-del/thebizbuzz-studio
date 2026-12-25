"use client";

import { useEffect, useRef } from "react";
import { img } from "./data";

const PARTS = [
  { t: "Pickled jalapeños", d: "Sliced thick, a little sweet, properly hot." },
  { t: "Salsa roja", d: "Blistered tomato and red chili, made each morning." },
  { t: "Snappy beef dog", d: "Grilled until the skin cracks when you bite." },
  { t: "Butter-toasted bun", d: "Soft inside, golden outside, strong enough to hold it all." },
];
const BITS = [
  { n: "p1", c: "d1", k: 1.3 },
  { n: "p2", c: "d2", k: 0.9 },
  { n: "p3", c: "d3", k: 1.5 },
  { n: "p4", c: "d4", k: 0.7 },
  { n: "p5", c: "d5", k: 1.1 },
  { n: "p8", c: "d6", k: 1.7 },
  { n: "p10", c: "d7", k: 1.2 },
];

export function DcDog() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const f = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const v = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.setProperty("--v", Math.max(-1, Math.min(1, v)).toFixed(4));
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    window.addEventListener("scroll", go, { passive: true });
    window.addEventListener("resize", go);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", go);
      window.removeEventListener("resize", go);
    };
  }, []);

  return (
    <section className="dc-dog" id="don-dog">
      <div className="dc-wrap">
        <h2 className="dc-h">Meet the Don Dog.</h2>
        <div className="dc-dog-row">
          <div className="dc-dog-stage" ref={ref}>
            {BITS.map((b) => (
              <img key={b.n} className={`dc-orb ${b.c}`} style={{ "--k": b.k } as React.CSSProperties} src={img(b.n)} alt="" aria-hidden loading="lazy" />
            ))}
            <img className="dc-dog-main" src={img("dog")} alt="The Don Dog, loaded with jalapeños, salsa and mustard" loading="lazy" />
          </div>
          <dl>
            {PARTS.map((p) => (
              <div key={p.t}>
                <dt>{p.t}</dt>
                <dd>{p.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
