"use client";

import { useEffect, useRef } from "react";

/*
  Cold cup: condensation on the lime cooler. Small beads sit on the plastic, some swell until they
  are too heavy, then slide down, swallow the beads in their way and leave a wet trail.
  Every drop shows the drink behind it upside down, the way real water does.
  All numbers are in pixels of the combo picture (1700 x 1117).
*/
const PIC = { w: 1700, h: 1117 };
const BOX = { x: 1120, y: 200, w: 475, h: 665 };
const LEFT = [[215, 1137], [400, 1155], [590, 1170], [860, 1194]];
const RIGHT = [[215, 1576], [400, 1546], [600, 1519], [860, 1494]];
const FLOOR = [[1180, 704], [1260, 743], [1340, 783], [1450, 825], [1494, 836]];
const BEADS = 150;

type Drop = { s: number; y: number; r: number; full: number; grow: number; k: number[]; v: number; run: boolean; t: number; wob: number; left: number; wet: number; art?: HTMLCanvasElement };
type Trail = { x: number; y: number; w: number; a: number };

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const along = (p: number[][], v: number) => {
  let i = 0;
  while (i < p.length - 2 && v > p[i + 1][0]) i++;
  const [a, b] = [p[i], p[i + 1]];
  return a[1] + ((b[1] - a[1]) * (v - a[0])) / (b[0] - a[0]);
};
const xAt = (s: number, y: number) => along(LEFT, y) * (1 - s) + along(RIGHT, y) * s;
/* The cup is round, so drops near its sides look narrower */
const thin = (s: number) => Math.sqrt(1 - (2 * s - 1) ** 2 * 0.72);
const make = (y: number, r: number, grown: boolean, s = rnd(0.03, 0.97)): Drop => ({
  s, y, r: grown ? r : 0.2, full: r, grow: rnd(0.5, 1.4), k: Array.from({ length: 9 }, () => rnd(-1, 1)), v: 0, run: false, t: 0, wob: rnd(0, 6), left: 0, wet: 0,
});

function outline(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, k: number[], tear: number) {
  const n = k.length;
  const p = k.map((q, i) => {
    const a = (i / n) * Math.PI * 2;
    const up = Math.max(0, -Math.sin(a));
    const m = 1 + q * 0.09 * (1 - tear * 0.7);
    return [x + Math.cos(a) * w * m * (1 - tear * 0.5 * up), y + Math.sin(a) * h * m * (1 + tear * 0.45 * up)];
  });
  c.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = p[i % n];
    const b = p[(i + 1) % n];
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    if (i === 0) c.moveTo(mx, my);
    else c.quadraticCurveTo(a[0], a[1], mx, my);
  }
  c.closePath();
}

/* px, py: where the drop sits in the picture. x, y: where to paint it. */
function water(c: CanvasRenderingContext2D, pic: HTMLImageElement, x: number, y: number, px: number, py: number, w: number, h: number, k: number[], tear: number, unit: number) {
  c.save();
  c.shadowColor = "rgba(38,58,0,0.5)";
  c.shadowBlur = w * 0.5 * unit;
  c.shadowOffsetY = h * 0.22 * unit;
  c.fillStyle = "rgba(90,115,10,0.55)";
  outline(c, x, y, w * 0.96, h * 0.96, k, tear);
  c.fill();
  c.restore();
  c.save();
  outline(c, x, y, w, h, k, tear);
  c.clip();
  const zoom = 4.2;
  const top = h * (1 + tear * 0.5);
  c.save();
  c.translate(x, y);
  c.scale(-1, -1);
  const sw = Math.min(w * 2 * zoom, 260);
  const sh = Math.min((h + top) * zoom, 260);
  const q = pic.naturalWidth / PIC.w;
  const sx = Math.min(Math.max(px - sw / 2, 1200), 1500 - sw);
  const sy = Math.min(Math.max(py - sh / 2, 240), 720 - sh);
  c.drawImage(pic, sx * q, sy * q, sw * q, sh * q, -w * 1.1, -h * 1.1, w * 2.2, h * 1.1 + top * 1.1);
  c.restore();
  const g = c.createLinearGradient(0, y - top, 0, y + h);
  g.addColorStop(0, "rgba(34,56,0,0.62)");
  g.addColorStop(0.45, "rgba(60,85,0,0.14)");
  g.addColorStop(0.72, "rgba(255,255,235,0.22)");
  g.addColorStop(1, "rgba(255,255,240,0.78)");
  c.fillStyle = g;
  c.fillRect(x - w * 1.3, y - top * 1.2, w * 2.6, (h + top) * 1.3);
  c.lineWidth = w * 0.2;
  c.strokeStyle = "rgba(34,54,0,0.32)";
  outline(c, x, y, w, h, k, tear);
  c.stroke();
  c.restore();
  c.fillStyle = "rgba(255,255,255,0.96)";
  c.beginPath();
  c.ellipse(x - w * 0.3, y - h * 0.38, w * 0.2, h * 0.15, -0.5, 0, 7);
  c.fill();
  c.fillStyle = "rgba(255,255,255,0.55)";
  c.beginPath();
  c.ellipse(x + w * 0.3, y + h * 0.5, w * 0.24, h * 0.09, -0.5, 0, 7);
  c.fill();
}

export function Drops({ src, alt }: { src: string; alt: string }) {
  const picRef = useRef<HTMLImageElement>(null);
  const boxRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const pic = picRef.current;
    const box = boxRef.current;
    const c = box?.getContext("2d");
    if (!pic || !box || !c) return;
    let unit = 0;
    let raf = 0;
    let last = 0;
    let next = 0.5;
    let seen = false;
    let trail: Trail[] = [];
    /* more beads high up where the ice is */
    const size = () => (Math.random() < 0.72 ? rnd(2, 4.4) : rnd(4.4, 9.2));
    const spot = () => 222 + Math.pow(Math.random(), 1.25) * 590;
    let drops: Drop[] = [];
    const free = (s: number, y: number, r: number) => {
      const x = xAt(s, y);
      return drops.every((d) => Math.hypot(xAt(d.s, d.y) - x, d.y - y) > (d.full + r) * 1.12);
    };
    const add = (grown: boolean) => {
      for (let i = 0; i < 12; i++) {
        const d = make(spot(), size(), grown);
        if (free(d.s, d.y, d.full)) return void drops.push(d);
      }
    };
    for (let i = 0; i < BEADS; i++) add(true);

    const fit = () => {
      const w = box.clientWidth;
      const u = (w * Math.min(3, Math.max(1.5, window.devicePixelRatio || 1))) / BOX.w;
      if (!w || Math.abs(u - unit) < 0.001) return;
      unit = u;
      box.width = Math.round(BOX.w * u);
      box.height = Math.round(BOX.h * u);
      drops.forEach((d) => (d.art = undefined));
    };

    /* a resting bead is painted once, then stamped */
    const stamp = (d: Drop) => {
      const m = d.full * 2.2;
      const a = document.createElement("canvas");
      a.width = a.height = Math.max(4, Math.ceil(m * 2 * unit));
      const ac = a.getContext("2d");
      if (ac) {
        ac.scale(a.width / (m * 2), a.width / (m * 2));
        water(ac, pic, m, m, xAt(d.s, d.y), d.y, d.full * thin(d.s), d.full * 1.08, d.k, 0, unit);
      }
      d.art = a;
    };

    const step = (dt: number) => {
      next -= dt;
      const running = drops.filter((d) => d.run);
      if (next <= 0 && running.length < 4) {
        next = rnd(0.7, 1.9);
        const still = drops.filter((d) => !d.run && d.r > 4.2 && d.y < 560 && d.s > 0.08 && d.s < 0.92);
        const d = still[Math.floor(Math.random() * still.length)];
        if (d) {
          d.run = true;
          d.r = d.full;
          d.full = rnd(12.5, 17);
          d.art = undefined;
        }
      }
      for (const d of drops) {
        if (!d.run) {
          if (d.r < d.full) d.r = Math.min(d.full, d.r + d.grow * dt);
          continue;
        }
        if (d.r < d.full) d.r = Math.min(d.full, d.r + 10 * dt);
        if (d.r < 11) continue;
        /* water sticks, lets go, sticks again */
        d.t -= dt;
        if (d.t <= 0) {
          d.t = rnd(0.18, 0.9);
          d.grow = Math.random() < 0.28 ? rnd(4, 18) : rnd(70, 250);
        }
        d.v += (d.grow - d.v) * Math.min(1, dt * (d.grow > d.v ? 3.2 : 7));
        const go = d.v * dt;
        const x0 = xAt(d.s, d.y);
        d.y += go;
        d.wob += go * 0.035;
        d.s = Math.min(0.97, Math.max(0.03, d.s + Math.sin(d.wob) * go * 0.00055));
        const w = d.r * thin(d.s);
        d.left += go;
        d.wet += go;
        if (d.wet > 3) {
          d.wet = 0;
          trail.push({ x: x0, y: d.y - d.r * 0.4, w, a: 1 });
        }
        const x = xAt(d.s, d.y);
        for (const o of drops) {
          if (o === d || o.run || o.r <= 0) continue;
          if (Math.hypot(xAt(o.s, o.y) - x, (o.y - d.y) * 0.8) < d.r * 0.95 + o.r * 0.6 && o.y > d.y - d.r) {
            d.full = d.r = Math.min(19, Math.sqrt(d.r * d.r + o.r * o.r * 0.35));
            o.r = -1;
          }
        }
        if (d.left > rnd(16, 60)) {
          d.left = 0;
          const b = make(d.y - d.r * 2.3, rnd(1.8, 4), true, d.s + rnd(-0.008, 0.008));
          b.full = Math.min(b.full, d.r * 0.32);
          b.r = b.full;
          extra.push(b);
          d.full = d.r = Math.max(11.2, d.r * 0.985);
        }
      }
      drops = drops.filter((d) => d.r > 0 && d.y < along(FLOOR, xAt(d.s, Math.min(d.y, 860))) + 40).concat(extra.splice(0));
      if (drops.length < BEADS && Math.random() < dt * 14) add(false);
      if (drops.length > BEADS + 50) drops.splice(drops.findIndex((d) => !d.run), 1);
      trail.forEach((q) => (q.a -= dt * 0.42));
      trail = trail.filter((q) => q.a > 0);
    };
    const extra: Drop[] = [];

    const paint = () => {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, box.width, box.height);
      c.setTransform(unit, 0, 0, unit, -BOX.x * unit, -BOX.y * unit);
      c.save();
      c.beginPath();
      LEFT.forEach(([y, x], i) => (i ? c.lineTo(Math.min(x, i === 3 ? 1179 : x), i === 3 ? 704 : y) : c.moveTo(x, y)));
      FLOOR.forEach(([x, y]) => c.lineTo(x, y));
      [...RIGHT].reverse().forEach(([y, x], i) => i && c.lineTo(x, y));
      c.closePath();
      c.clip();
      for (const q of trail) {
        c.fillStyle = `rgba(255,255,240,${(0.042 * q.a).toFixed(3)})`;
        c.beginPath();
        c.ellipse(q.x, q.y, q.w * 0.72, q.w * 0.8, 0, 0, 7);
        c.fill();
      }
      for (const d of drops) {
        if (d.run) continue;
        if (!d.art) stamp(d);
        const m = d.full * 2.2 * (d.r / d.full);
        if (d.art) c.drawImage(d.art, xAt(d.s, d.y) - m, d.y - m, m * 2, m * 2);
      }
      for (const d of drops) {
        if (!d.run) continue;
        const x = xAt(d.s, d.y);
        const tear = Math.min(1, d.v / 130);
        water(c, pic, x, d.y, x, d.y, d.r * thin(d.s) * (1 - tear * 0.1), d.r * (1.1 + tear * 0.22), d.k, tear, unit);
      }
      c.restore();
    };

    const loop = (now: number) => {
      raf = 0;
      if (!seen) return;
      const dt = Math.min(0.04, (now - (last || now)) / 1000);
      last = now;
      if (unit && pic.complete && pic.naturalWidth) {
        step(dt);
        paint();
      }
      raf = requestAnimationFrame(loop);
    };
    const eye = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      last = 0;
      if (seen && !raf) raf = requestAnimationFrame(loop);
    }, { rootMargin: "80px" });
    const ruler = new ResizeObserver(fit);
    fit();
    eye.observe(box);
    ruler.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      eye.disconnect();
      ruler.disconnect();
    };
  }, []);

  return (
    <div className="dc-cold">
      <img ref={picRef} src={src} alt={alt} loading="lazy" decoding="async" />
      <canvas ref={boxRef} aria-hidden />
    </div>
  );
}
