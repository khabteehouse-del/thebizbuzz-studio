"use client";

import { useEffect, useRef, useState } from "react";

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; spr: number };

const HOLD_A = 1200;
const WIPE = 3600;
const HOLD_B = 3200;
const FADE = 900;
const TOTAL = HOLD_A + WIPE + HOLD_B + FADE;

function sprite(rgb: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  if (!g) return c;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,0.3)");
  gr.addColorStop(0.18, `rgba(${rgb},0.8)`);
  gr.addColorStop(0.55, `rgba(${rgb},0.2)`);
  gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return c;
}

const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);

/*
  Before and after with no slider. A fiery flare of blue and red flames sweeps across the car and
  burns the mud away. It plays by itself, loops, and only runs while the section is on screen.
*/
export function GwFlare() {
  const box = useRef<HTMLDivElement>(null);
  const clean = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [after, setAfter] = useState(false);

  useEffect(() => {
    const el = box.current;
    const cl = clean.current;
    const c = cv.current;
    if (!el || !cl || !c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const sprs = [sprite("63,166,255"), sprite("28,107,255"), sprite("255,59,31"), sprite("255,150,40")];
    const parts: P[] = [];
    let W = 0;
    let H = 0;
    let raf = 0;
    let t0 = 0;
    let last = 0;
    let shown = false;
    let visible = false;

    const resize = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const emit = (xe: number, n: number) => {
      const k = H / 520;
      for (let i = 0; i < n && parts.length < 560; i++) {
        const red = Math.random() < 0.5;
        const life = 0.45 + Math.random() * 0.75;
        parts.push({
          x: xe + (Math.random() - 0.5) * 36 * k - (red ? 14 : 0),
          y: Math.random() * H * 1.05,
          vx: -(30 + Math.random() * 130) * k,
          vy: -(140 + Math.random() * 420) * k,
          life,
          max: life,
          size: (34 + Math.random() * 62) * k,
          spr: red ? (Math.random() < 0.55 ? 2 : 3) : Math.random() < 0.55 ? 0 : 1,
        });
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = (now - t0) % TOTAL;

      let prog = 0;
      let fade = 0;
      let u = 0;
      const active = t >= HOLD_A && t < HOLD_A + WIPE;
      if (t >= HOLD_A) {
        if (active) {
          u = (t - HOLD_A) / WIPE;
          prog = ease(u);
        } else {
          prog = 1;
          if (t >= HOLD_A + WIPE + HOLD_B) fade = (t - HOLD_A - WIPE - HOLD_B) / FADE;
        }
      }
      const xe = (-0.07 + prog * 1.14) * W;
      cl.style.clipPath = `inset(0 ${Math.max(0, 100 - (xe / W) * 100).toFixed(2)}% 0 0)`;
      cl.style.opacity = String(1 - fade);
      const nowAfter = t >= HOLD_A + WIPE * 0.55 && fade < 0.4;
      if (nowAfter !== shown) {
        shown = nowAfter;
        setAfter(nowAfter);
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      if (active) {
        emit(xe, Math.round(dt * 900));
        const pulse = Math.sin(Math.PI * u);
        // light bar and halo at the edge
        const bw = Math.max(46, W * 0.055);
        const g = ctx.createLinearGradient(xe - bw, 0, xe + bw, 0);
        g.addColorStop(0, "rgba(255,70,40,0)");
        g.addColorStop(0.35, `rgba(255,70,40,${0.3 * pulse})`);
        g.addColorStop(0.5, `rgba(235,245,255,${0.5 * pulse})`);
        g.addColorStop(0.65, `rgba(40,130,255,${0.5 * pulse})`);
        g.addColorStop(1, "rgba(28,107,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(xe - bw, 0, bw * 2, H);
        // anamorphic lens streak
        const sy = H * 0.52;
        const sg = ctx.createLinearGradient(xe - W * 0.55, 0, xe + W * 0.55, 0);
        sg.addColorStop(0, "rgba(63,166,255,0)");
        sg.addColorStop(0.5, `rgba(190,225,255,${0.9 * pulse})`);
        sg.addColorStop(1, "rgba(255,80,50,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(xe - W * 0.55, sy - 2.5, W * 1.1, 5);
        const cg = ctx.createRadialGradient(xe, sy, 0, xe, sy, H * 0.5);
        cg.addColorStop(0, `rgba(255,255,255,${0.45 * pulse})`);
        cg.addColorStop(0.25, `rgba(63,166,255,${0.25 * pulse})`);
        cg.addColorStop(1, "rgba(28,107,255,0)");
        ctx.fillStyle = cg;
        ctx.fillRect(xe - H * 0.5, 0, H, H);
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= dt;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy *= 0.985;
        const a = p.life / p.max;
        const s = p.size * (0.35 + 0.65 * a);
        ctx.globalAlpha = Math.min(1, a * 1.2) * 0.6;
        ctx.drawImage(sprs[p.spr], p.x - s * 0.36, p.y - s * 0.85, s * 0.72, s * 1.7);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const start = () => {
      if (raf) return;
      resize();
      t0 = performance.now();
      last = t0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      parts.length = 0;
      ctx.clearRect(0, 0, W, H);
    };

    const io = new IntersectionObserver(
      (list) => {
        visible = list[0]?.isIntersecting ?? false;
        if (visible) start();
        else stop();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    const ro = new ResizeObserver(() => {
      if (visible) resize();
    });
    ro.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={box} className="gw-cmp gw-flare" role="img" aria-label="The same car in mud, then burned clean by a sweep of blue and red light">
      <div className="gw-cmp-img gw-cmp-dirty" />
      <div ref={clean} className="gw-cmp-img gw-cmp-clean" style={{ clipPath: "inset(0 100% 0 0)" }} />
      <canvas ref={cv} className="gw-flare-cv" aria-hidden />
      <span className={`gw-cmp-tag gw-cmp-tag-l ${after ? "is-after" : ""}`}>{after ? "After" : "Before"}</span>
    </div>
  );
}
