/* The Sun Dial engine: one day on the island, mapped to scroll.
   Each page covers its own stretch of the day; colours, the sun and the
   header clock are worked out from the hour. */

type Stop = { h: number; bg: string; bg2: string; ink: string; acc: string; glow: string };

const STOPS: Stop[] = [
  { h: 5.5, bg: "#efd3c6", bg2: "#f7e6dc", ink: "#3b2531", acc: "#c8644a", glow: "#ffb08a" },
  { h: 8, bg: "#f6e8dc", bg2: "#fbf3ea", ink: "#2c2a33", acc: "#c47a45", glow: "#ffd6a6" },
  { h: 11.5, bg: "#e2f1ef", bg2: "#f1f8f6", ink: "#0d3a44", acc: "#0f8b90", glow: "#fff4cf" },
  { h: 15, bg: "#eaf0e6", bg2: "#f5f7ef", ink: "#1e3a3a", acc: "#3d8a7a", glow: "#ffe9b0" },
  { h: 17.2, bg: "#f3dcbc", bg2: "#f9ead2", ink: "#3a2414", acc: "#b5642c", glow: "#ffc06e" },
  { h: 18.6, bg: "#e8a07a", bg2: "#f0b893", ink: "#2b120b", acc: "#7d2a14", glow: "#ff7b45" },
  { h: 19.6, bg: "#3b2f5c", bg2: "#4a3b6b", ink: "#f6efff", acc: "#f5c27e", glow: "#c46aa0" },
  { h: 21, bg: "#101a3a", bg2: "#18244a", ink: "#ecf0ff", acc: "#f3c77a", glow: "#4c5bb0" },
  { h: 23, bg: "#070d22", bg2: "#0e1630", ink: "#e6ebff", acc: "#f3c77a", glow: "#27336e" },
];

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const x = hex(a);
  const y = hex(b);
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",")})`;
};

export function palette(h: number) {
  let i = 0;
  while (i < STOPS.length - 2 && h > STOPS[i + 1].h) i++;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const t = Math.min(1, Math.max(0, (h - a.h) / (b.h - a.h)));
  const e = t * t * (3 - 2 * t);
  return {
    bg: mix(a.bg, b.bg, e),
    bg2: mix(a.bg2, b.bg2, e),
    ink: mix(a.ink, b.ink, e),
    acc: mix(a.acc, b.acc, e),
    glow: mix(a.glow, b.glow, e),
  };
}

/* Sun position on an arc: rises at 6, highest at 12:30, sets at 19:15. */
export function sun(h: number) {
  const t = (h - 6) / (19.25 - 6);
  const x = 4 + t * 92;
  const y = 88 - Math.sin(Math.min(1, Math.max(0, t)) * Math.PI) * 74;
  const night = Math.min(1, Math.max(0, (h - 19) / 1.4));
  return { x, y, night };
}

export function clock(h: number) {
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60 / 5) * 5;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export function phase(h: number) {
  if (h < 7) return "Dawn";
  if (h < 11) return "Morning";
  if (h < 14) return "Midday";
  if (h < 17) return "Afternoon";
  if (h < 19.3) return "Sunset";
  if (h < 21) return "Dusk";
  return "Night";
}

/* Each page keeps its own stretch of the day. */
export const RANGES: Record<string, [number, number]> = {
  "/solara": [5.75, 22.5],
  "/solara/island": [5.75, 11],
  "/solara/villas": [7.5, 18.4],
  "/solara/experiences": [9, 16.5],
  "/solara/pools": [11, 19.8],
  "/solara/spa": [16, 21.2],
  "/solara/dining": [18.8, 23],
};
