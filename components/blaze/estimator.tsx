"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { extras, svcs } from "./data";
import type { SvcId } from "./data";

/* Instant price range. No API, no database: plain maths in the browser. */
export function BzEstimator() {
  const [id, setId] = useState<SvcId>("driveway");
  const svc = svcs.find((s) => s.id === id) ?? svcs[0];
  const [size, setSize] = useState(svc.def);
  const [ex, setEx] = useState<string[]>([]);

  const pick = (next: SvcId) => {
    const s = svcs.find((x) => x.id === next) ?? svcs[0];
    setId(next);
    setSize(s.def);
  };

  const { lo, hi } = useMemo(() => {
    let a = Math.max(svc.floor, size * svc.lo);
    let b = Math.max(svc.floor * 1.3, size * svc.hi);
    let add = 0;
    let mult = 1;
    for (const e of extras) {
      if (!ex.includes(e.id)) continue;
      if (e.kind === "pct") mult += e.v;
      else add += e.v;
    }
    a = a * mult + add;
    b = b * mult + add;
    const r = (n: number) => Math.round(n / 5) * 5;
    return { lo: r(a), hi: r(b) };
  }, [svc, size, ex]);

  const fill = ((size - svc.min) / (svc.max - svc.min)) * 100;

  const lock = () => {
    window.dispatchEvent(
      new CustomEvent("bz-estimate", {
        detail: {
          service: svc.id,
          note: `${svc.name}, about ${size.toLocaleString("en-US")} ${svc.unit}${
            ex.length ? `, extras: ${extras.filter((e) => ex.includes(e.id)).map((e) => e.label).join(", ")}` : ""
          }. Price check: $${lo} to $${hi}.`,
        },
      })
    );
  };

  return (
    <div className="bz-est">
      <div className="bz-est-form">
        <p className="bz-est-label">1. What are we washing?</p>
        <div className="bz-chips" role="tablist">
          {svcs.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`bz-chip ${s.id === id ? "is-on" : ""}`}
              onClick={() => pick(s.id)}
            >
              <span>{s.name}</span>
            </button>
          ))}
        </div>

        <p className="bz-est-label">
          2. How big? <b>{size.toLocaleString("en-US")}</b> <em>{svc.unit}</em>
        </p>
        <input
          className="bz-slider"
          type="range"
          min={svc.min}
          max={svc.max}
          step={svc.step}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          style={{ "--f": `${fill}%` } as CSSProperties}
          aria-label="Size"
        />

        <p className="bz-est-label">3. Any extras?</p>
        <div className="bz-extras">
          {extras.map((e) => (
            <label key={e.id} className={`bz-extra ${ex.includes(e.id) ? "is-on" : ""}`}>
              <input
                type="checkbox"
                checked={ex.includes(e.id)}
                onChange={() => setEx((c) => (c.includes(e.id) ? c.filter((x) => x !== e.id) : [...c, e.id]))}
              />
              <span>{e.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="bz-est-out">
        <p className="bz-est-kicker">Your price check</p>
        <p className="bz-est-price">
          <sup>$</sup>
          {lo.toLocaleString("en-US")}
          <i>to</i>
          <sup>$</sup>
          {hi.toLocaleString("en-US")}
        </p>
        <p className="bz-est-note">
          Sample estimate for this demo. A real quote follows a free photo check, with no obligation.
        </p>
        <a className="bz-btn bz-btn-fire" href="#quote" onClick={lock}>
          <span>Lock this quote</span>
        </a>
      </div>
    </div>
  );
}
