"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { PHONE, TEL, stages } from "./data";

const COUNT = 27;
const src = (i: number) => `/images/glossworks/frames/f${String(i + 1).padStart(2, "0")}.webp`;

/*
  Scroll scrubbed shine. The page scrolls while the stage stays pinned. Twenty seven frames of one
  muddy car being polished to a mirror finish are drawn on a canvas and blended into each other,
  so the shine follows the visitor's finger or wheel.
*/
export function GwHero() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const num = useRef<HTMLElement>(null);

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    let raf = 0;
    let lastFF = -1;
    let ff = 0;

    const ready = (im: HTMLImageElement | undefined) => !!im && im.complete && im.naturalWidth > 0;
    const pick = (i: number) => {
      for (let k = i; k >= 0; k--) if (ready(imgs[k])) return imgs[k];
      for (let k = i + 1; k < COUNT; k++) if (ready(imgs[k])) return imgs[k];
      return null;
    };

    const draw = () => {
      const c = canvas.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const i0 = Math.min(COUNT - 1, Math.max(0, Math.floor(ff)));
      const i1 = Math.min(COUNT - 1, i0 + 1);
      const a = ff - i0;
      const A = pick(i0);
      if (!A) return;
      ctx.globalAlpha = 1;
      ctx.drawImage(A, 0, 0, c.width, c.height);
      if (i1 !== i0 && a > 0.01) {
        const B = pick(i1);
        if (B && B !== A) {
          ctx.globalAlpha = a;
          ctx.drawImage(B, 0, 0, c.width, c.height);
          ctx.globalAlpha = 1;
        }
      }
      lastFF = ff;
    };

    const calc = () => {
      raf = 0;
      const w = wrap.current;
      const s = stage.current;
      if (!w || !s) return;
      const r = w.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, total > 0 ? -r.top / total : 0));
      const shine = Math.min(1, Math.max(0, (p - 0.05) / 0.82));
      ff = shine * (COUNT - 1);
      const pct = Math.round(shine * 100);
      s.style.setProperty("--s", shine.toFixed(4));
      s.style.setProperty("--p", p.toFixed(4));
      s.dataset.stage = String(pct < 12 ? 0 : pct < 50 ? 1 : pct < 92 ? 2 : 3);
      if (num.current) num.current.textContent = String(pct).padStart(2, "0");
      if (Math.abs(ff - lastFF) > 0.002) draw();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };

    for (let i = 0; i < COUNT; i++) {
      const im = new Image();
      im.decoding = "async";
      im.onload = onScroll;
      im.src = src(i);
      imgs.push(im);
    }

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
            <canvas
              ref={canvas}
              width={1106}
              height={614}
              role="img"
              aria-label="A muddy performance sedan being polished to a mirror finish as you scroll"
            />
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
