"use client";

import { useState } from "react";
import { Pic } from "./ui";
import { points, sheet } from "./data";

/* Where each point sits on the drawing, as fractions of its width and height. */
const spot: Record<string, [number, number]> = {
  neck: [0.372, 0.14],
  shoulders: [0.663, 0.175],
  arms: [0.219, 0.26],
  belly: [0.388, 0.371],
  waist: [0.179, 0.325],
  hips: [0.092, 0.429],
  knees: [0.388, 0.688],
  legs: [0.398, 0.875],
};

/* Interactive body map: tap a point to see what is done there. */
export function BodyMap() {
  const [i, setI] = useState(3);
  const p = points[i];

  return (
    <div className="ls-map">
      <div className="ls-fig" role="group" aria-label="Body map">
        <img className="ls-body" src="/images/lymph-sculpt/body.png" alt="" aria-hidden width={588} height={1950} />

        {points.map((pt, k) => (
          <button
            key={pt.id}
            type="button"
            className={`ls-dot${k === i ? " on" : ""}`}
            style={{ left: `${spot[pt.id][0] * 100}%`, top: `${spot[pt.id][1] * 100}%` }}
            aria-label={pt.name}
            aria-pressed={k === i}
            onClick={() => setI(k)}
          >
            <span>{pt.n}</span>
          </button>
        ))}
      </div>

      <div className="ls-stage" key={p.id}>
        <div className="ls-pane-img">
          <Pic src={sheet(p.n)} alt={p.name} pos="50% 35%" />
        </div>
        <span className="ls-bignum" aria-hidden>0{p.n}</span>
      </div>

      <ol className="ls-index" aria-label="Choose an area">
        {points.map((pt, k) => (
          <li key={pt.id} className={k === i ? "on" : ""}>
            <button type="button" onClick={() => setI(k)} aria-pressed={k === i}>
              <i>0{pt.n}</i>
              <span>{pt.name}</span>
            </button>
            {k === i && (
              <div className="ls-index-more">
                <p className="ls-kick">{pt.method}</p>
                <p>{pt.line}</p>
                <p className="ls-feel"><b>It feels</b> {pt.feel}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
