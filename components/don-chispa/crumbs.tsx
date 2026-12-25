"use client";

import { useEffect, useRef } from "react";
import { img } from "./data";
import { lift, spot } from "./spot";

/*
  Two small food effects drawn on one canvas each:
  filling - pieces cut from the burrito photo work loose at the open end, tip over the edge and tumble down the card
  sizzle  - hot fat pops off the hot dog in little bursts
*/
type Kind = "filling" | "sizzle";
type Bit = { x: number; y: number; vx: number; vy: number; a: number; va: number; r: number; age: number; life: number; n: number; lip: number };

const CELL = 96;
/* good pieces in the sheet: tomato, lettuce, corn, steak, pepper, tomato, bean */
const PIECES = [0, 1, 2, 3, 5, 7, 8];
/* along the top of the sausage and its toppings, in shares of the hot dog photo */
const HOT = [[0.16, 0.66], [0.22, 0.52], [0.32, 0.4], [0.42, 0.36], [0.5, 0.27], [0.62, 0.17], [0.7, 0.16], [0.8, 0.17], [0.85, 0.24]];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export function Crumbs({ kind }: { kind: Kind }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const card = cv?.closest<HTMLElement>(".dc-card");
    const pic = card?.querySelector<HTMLImageElement>(".dc-pic img");
    const words = card?.querySelector<HTMLElement>(".dc-card-b");
    const c = cv?.getContext("2d");
    if (!cv || !card || !pic || !words || !c) return;
    const sheet = new Image();
    if (kind === "filling") sheet.src = img("burrito-bits");
    let raf = 0;
    let last = 0;
    let next = 0.3;
    let seen = false;
    let bits: Bit[] = [];
    let g = { w: 0, h: 0, x: 0, y: 0, iw: 0, ih: 0, dpr: 1, foot: 0 };

    const fit = () => {
      const w = card.clientWidth;
      const h = card.clientHeight;
      if (!w || !pic.offsetWidth) return;
      const p = spot(card, pic);
      const up = Math.max(0, 40 - p.y);
      const below = 90;
      const dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      cv.style.top = `${-up}px`;
      cv.style.height = `${h + up + below}px`;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round((h + up + below) * dpr);
      if (kind === "filling") lift(card, words);
      g = { w, h, x: p.x, y: p.y + up, iw: pic.offsetWidth, ih: pic.offsetHeight, dpr, foot: h + up };
    };

    const drop = () => {
      const u = g.iw / 218;
      bits.push({
        x: g.x + g.iw * rnd(0.12, 0.6), y: g.y + g.ih * rnd(0.9, 0.945), vx: rnd(-16, 10) * u, vy: rnd(4, 14) * u, a: rnd(0, 6.3), va: rnd(-2.5, 2.5),
        r: rnd(9.5, 17) * u, age: 0, life: 6, n: PIECES[Math.floor(Math.random() * PIECES.length)], lip: g.y + g.ih * rnd(0.975, 1.005),
      });
    };
    const pop = () => {
      const u = g.iw / 370;
      const i = Math.floor(rnd(0, HOT.length - 1.001));
      const k = Math.random();
      const x = g.x + g.iw * (HOT[i][0] * (1 - k) + HOT[i + 1][0] * k);
      const y = g.y + g.ih * (HOT[i][1] * (1 - k) + HOT[i + 1][1] * k + 0.05);
      const n = Math.random() < 0.35 ? 8 : 4;
      for (let q = 0; q < n; q++) {
        bits.push({ x, y, vx: rnd(-70, 70) * u, vy: rnd(-215, -90) * u, a: 0, va: 0, r: (Math.random() < 0.3 ? rnd(2.8, 4.2) : rnd(1.3, 2.5)) * u, age: 0, life: rnd(0.55, 1.05), n: 0, lip: 0 });
      }
    };

    const step = (dt: number) => {
      next -= dt;
      const u = g.iw / (kind === "filling" ? 218 : 370);
      if (next <= 0) {
        if (kind === "filling") {
          drop();
          next = Math.random() < 0.3 ? rnd(0.08, 0.2) : rnd(0.3, 0.75);
        } else {
          pop();
          next = Math.random() < 0.4 ? rnd(0.05, 0.14) : rnd(0.16, 0.42);
        }
      }
      for (const b of bits) {
        b.age += dt;
        if (kind === "filling") {
          /* it creeps to the edge first, then lets go */
          const free = b.y > b.lip;
          b.vy += (free ? 560 : 34) * u * dt;
          if (free && Math.abs(b.va) < 5) b.va *= 1 + dt * 3.4;
          b.vx *= 1 - dt * 0.5;
        } else b.vy += 520 * u * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.a += b.va * dt * (kind === "filling" && b.y < b.lip ? 0.35 : 1);
      }
      bits = bits.filter((b) => b.age < b.life && b.y < g.foot);
    };

    const paint = () => {
      c.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
      c.clearRect(0, 0, g.w, g.foot + 90);
      if (kind === "filling") {
        if (!sheet.complete || !sheet.naturalWidth) return;
        for (const b of bits) {
          const out = Math.min(1, Math.max(0, (b.y - b.lip) / 14));
          c.save();
          c.globalAlpha = Math.min(1, b.age / 0.35) * Math.min(1, Math.max(0, (g.foot - 2 - b.y) / 60));
          c.translate(b.x, b.y);
          c.shadowColor = "rgba(28,8,38,0.42)";
          c.shadowBlur = (2 + out * 6) * g.dpr;
          c.shadowOffsetX = out * 3 * g.dpr;
          c.shadowOffsetY = (1 + out * 7) * g.dpr;
          c.rotate(b.a);
          c.drawImage(sheet, b.n * CELL, 0, CELL, CELL, -b.r, -b.r, b.r * 2, b.r * 2);
          c.restore();
        }
        return;
      }
      for (const b of bits) {
        const k = b.age / b.life;
        c.globalAlpha = Math.min(1, (1 - k) * 2.6);
        /* stretched along its path, like a real droplet caught by a camera */
        const v = Math.hypot(b.vx, b.vy);
        c.save();
        c.translate(b.x, b.y);
        c.rotate(Math.atan2(b.vy, b.vx));
        const long = b.r * (1 + Math.min(1.5, v / 130));
        const f = c.createRadialGradient(-b.r * 0.3, -b.r * 0.35, 0, 0, 0, long);
        f.addColorStop(0, "#fffbe6");
        f.addColorStop(0.35, "#ffd873");
        f.addColorStop(1, "#d9780c");
        c.fillStyle = f;
        c.beginPath();
        c.ellipse(0, 0, long, b.r, 0, 0, 7);
        c.fill();
        c.restore();
      }
      c.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!seen) return;
      const dt = Math.min(0.04, (now - (last || now)) / 1000);
      last = now;
      if (g.w && pic.complete) {
        step(dt);
        paint();
      }
      raf = requestAnimationFrame(loop);
    };
    const eye = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      last = 0;
      if (seen && !raf) raf = requestAnimationFrame(loop);
    });
    const ruler = new ResizeObserver(fit);
    pic.addEventListener("load", fit);
    fit();
    eye.observe(card);
    ruler.observe(card);
    ruler.observe(pic);
    return () => {
      cancelAnimationFrame(raf);
      eye.disconnect();
      ruler.disconnect();
      pic.removeEventListener("load", fit);
    };
  }, [kind]);

  return <canvas ref={ref} className="dc-over" aria-hidden />;
}
