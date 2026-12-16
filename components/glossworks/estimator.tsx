"use client";

import { useMemo, useState } from "react";
import { addons, conditions, packages, vehicles } from "./data";
import type { PkgId } from "./data";

/* Instant price range. No API, no database: plain maths in the browser. */
export function GwEstimator() {
  const [pkg, setPkg] = useState<PkgId>("full");
  const [veh, setVeh] = useState("sedan");
  const [cond, setCond] = useState("grime");
  const [ex, setEx] = useState<string[]>([]);

  const p = packages.find((x) => x.id === pkg) ?? packages[1];
  const v = vehicles.find((x) => x.id === veh) ?? vehicles[1];
  const c = conditions.find((x) => x.id === cond) ?? conditions[1];

  const { lo, hi } = useMemo(() => {
    let base = p.from * v.m * c.m;
    for (const a of addons) if (ex.includes(a.id)) base += a.v;
    const r = (n: number) => Math.round(n / 5) * 5;
    return { lo: r(base * 0.95), hi: r(base * 1.15) };
  }, [p, v, c, ex]);

  const lock = () => {
    window.dispatchEvent(
      new CustomEvent("gw-estimate", {
        detail: {
          pkg: p.id,
          vehicle: v.id,
          note: `${p.name} for a ${v.name.toLowerCase()}, condition: ${c.name.toLowerCase()}${
            ex.length ? `, add-ons: ${addons.filter((a) => ex.includes(a.id)).map((a) => a.label).join(", ")}` : ""
          }. Price check: $${lo} to $${hi}.`,
        },
      })
    );
  };

  return (
    <div className="gw-est">
      <div className="gw-est-form">
        <p className="gw-est-label">1. Package</p>
        <div className="gw-chips">
          {packages.map((x) => (
            <button key={x.id} type="button" className={`gw-chip ${x.id === pkg ? "is-on" : ""}`} onClick={() => setPkg(x.id as PkgId)}>
              <span>{x.name}</span>
            </button>
          ))}
        </div>

        <p className="gw-est-label">2. Vehicle</p>
        <div className="gw-chips">
          {vehicles.map((x) => (
            <button key={x.id} type="button" className={`gw-chip ${x.id === veh ? "is-on" : ""}`} onClick={() => setVeh(x.id)}>
              <span>{x.name}</span>
            </button>
          ))}
        </div>

        <p className="gw-est-label">
          3. How dirty is it? <em>{c.note}</em>
        </p>
        <div className="gw-chips">
          {conditions.map((x) => (
            <button key={x.id} type="button" className={`gw-chip ${x.id === cond ? "is-on" : ""}`} onClick={() => setCond(x.id)}>
              <span>{x.name}</span>
            </button>
          ))}
        </div>

        <p className="gw-est-label">4. Add-ons</p>
        <div className="gw-extras">
          {addons.map((a) => (
            <label key={a.id} className={`gw-extra ${ex.includes(a.id) ? "is-on" : ""}`}>
              <input
                type="checkbox"
                checked={ex.includes(a.id)}
                onChange={() => setEx((cur) => (cur.includes(a.id) ? cur.filter((x) => x !== a.id) : [...cur, a.id]))}
              />
              <span>{a.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="gw-est-out">
        <p className="gw-est-kicker">Your price check</p>
        <p className="gw-est-price">
          <sup>$</sup>
          {lo.toLocaleString("en-US")}
          <i>to</i>
          <sup>$</sup>
          {hi.toLocaleString("en-US")}
        </p>
        <p className="gw-est-pkg">
          {p.name} &middot; {v.name}
        </p>
        <p className="gw-est-note">Sample estimate for this demo. A detailer confirms the final price by text before the visit.</p>
        <a className="gw-btn gw-btn-chrome" href="#book" onClick={lock}>
          <span>Lock this price</span>
        </a>
      </div>
    </div>
  );
}
