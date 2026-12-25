"use client";

import { useEffect, useRef } from "react";
import { img } from "./data";

/*
  The pour. Two ketchup layers, rendered in 3D ahead of time, slide down at different speeds.
  Plain pictures moved by transform: sharp on every screen and light on phones.
*/
export function Ketchup({ bind }: { bind: (draw: (p: number) => void) => void }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const [back, front] = Array.from(el.children) as HTMLElement[];
    const place = (layer: HTMLElement, t: number, grow: number) => {
      const pic = layer.lastElementChild as HTMLElement;
      const y = t * (el.clientHeight + pic.offsetHeight);
      layer.style.transform = `translate3d(-50%, ${y.toFixed(1)}px, 0)`;
      pic.style.transform = `scaleY(${grow.toFixed(3)})`;
    };
    const draw = (p: number) => {
      el.style.visibility = p <= 0.001 ? "hidden" : "visible";
      const grow = Math.min(1, 0.62 + p * 0.95);
      place(back, Math.min(1, Math.pow(p, 0.86) * 1.06), Math.min(1.04, grow + 0.06));
      place(front, p, grow);
    };
    draw(0);
    bind(draw);
  }, [bind]);

  return (
    <div className="dc-ket" ref={box} aria-hidden>
      <div className="dc-ket-l dc-ket-back">
        <i />
        <img src={img("ketchup-back").replace(".webp", ".avif")} alt="" />
      </div>
      <div className="dc-ket-l">
        <i />
        <img src={img("ketchup-front").replace(".webp", ".avif")} alt="" />
      </div>
    </div>
  );
}
