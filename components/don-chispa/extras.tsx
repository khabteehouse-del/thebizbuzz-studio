import type { CSSProperties } from "react";
import { img } from "./data";

/* Steam off the tacos and, lighter, the hot dog: a simulated loop, placed over the photo so it follows the card tilt */
export function FoodSteam({ of }: { of: "tacos" | "dog" }) {
  return <img className={`dc-steam-t dc-steam-${of}`} src={img("steam-tacos")} alt="" aria-hidden loading="lazy" decoding="async" />;
}

/* Sugar glints. Each one sits on a real sugar grain in the churro photo.
   left %, top %, size in % of the photo width, delay s, time between glints s */
const GRAINS = [
  [72.1, 65.2, 15.4, 4.4, 3.8],
  [41.7, 33.5, 7.0, 0.3, 4.1],
  [63.8, 44.9, 9.8, 2.7, 4.8],
  [82.2, 76.0, 12.6, 0.2, 3.9],
  [56.9, 38.1, 7.0, 1.1, 4.1],
  [36.7, 63.6, 7.0, 3.8, 3.2],
  [79.9, 59.0, 12.6, 2.9, 4.2],
  [14.7, 55.7, 7.0, 2.7, 3.8],
  [9.4, 71.8, 8.4, 0.2, 4.7],
  [22.1, 38.3, 15.4, 1.9, 4.1],
  [92.2, 84.4, 15.4, 1.4, 4.6],
  [66.2, 16.3, 8.4, 0.5, 4.1],
  [20.1, 70.5, 12.6, 1.7, 4.1],
  [71.8, 47.4, 7.0, 2.6, 4.2],
  [65.4, 76.6, 11.9, 3.1, 3.9],
  [51.7, 51.5, 15.4, 2.1, 4.8],
  [52.5, 83.3, 9.8, 1.4, 4.6],
  [28.2, 51.1, 8.4, 0.4, 3.6],
  [87.3, 61.4, 15.4, 4.0, 4.5],
  [57.3, 15.8, 9.8, 2.8, 3.1],
  [59.9, 86.4, 15.4, 1.9, 4.5],
  [27.8, 69.4, 12.6, 4.3, 3.8],
  [59.3, 56.2, 7.0, 3.5, 4.1],
  [29.2, 24.7, 9.8, 1.6, 3.7],
  [24.3, 83.3, 15.4, 2.7, 3.9],
  [51.0, 22.3, 7.0, 4.3, 3.9],
];

export function SugarGlints() {
  return (
    <span className="dc-glints" aria-hidden>
      {GRAINS.map(([x, y, s, d, t]) => (
        <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, width: `${s}%`, animationDelay: `${-d}s`, animationDuration: `${t}s` } as CSSProperties} />
      ))}
    </span>
  );
}
