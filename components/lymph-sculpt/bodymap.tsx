"use client";

import { useState } from "react";
import { Pic } from "./ui";
import { points, sheet } from "./data";

/* Interactive body map: tap a point to see what is done there. */
export function BodyMap() {
  const [i, setI] = useState(3);
  const p = points[i];

  return (
    <div className="ls-map">
      <div className="ls-fig" role="group" aria-label="Body map">
        <svg viewBox="0 0 240 580" aria-hidden>
          <defs>
            <linearGradient id="lsBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f0a7ad" stopOpacity="0.62" />
              <stop offset="1" stopColor="#b3293d" stopOpacity="0.3" />
            </linearGradient>
            <path
              id="lsHalf"
              d="M120 66 L111 66 C111 75 108 80 100 83 C88 87 78 89 70 97 C65 103 64 118 62 140 C60 162 56 184 52 206 C49 230 44 254 40 274 C38 283 36 290 38 296 C42 302 51 299 52 291 C54 272 58 250 62 228 C65 208 69 188 72 170 C74 154 76 140 78 126 C80 152 86 180 92 204 C95 222 86 244 66 268 C54 290 54 318 60 346 C65 376 70 398 72 424 C73 448 62 470 64 498 C65 520 68 540 66 556 C66 562 70 566 76 566 L100 566 C104 560 100 548 100 530 C100 498 104 468 104 440 C104 410 108 380 112 350 C114 320 116 296 118 276 L120 268 Z"
            />
            <path
              id="lsFlow"
              d="M84 548 C80 490 92 430 88 384 C92 340 108 304 114 274 M46 284 C54 236 64 196 76 134 M98 236 C102 196 100 150 108 108 L111 86"
            />
          </defs>
          <ellipse cx="120" cy="40" rx="19" ry="24" fill="url(#lsBody)" stroke="#e6c98a" strokeOpacity="0.85" strokeWidth="1" />
          <use href="#lsHalf" fill="url(#lsBody)" stroke="#e6c98a" strokeOpacity="0.85" strokeWidth="1" />
          <use href="#lsHalf" fill="url(#lsBody)" stroke="#e6c98a" strokeOpacity="0.85" strokeWidth="1" transform="translate(240 0) scale(-1 1)" />
          <use href="#lsFlow" className="flow" fill="none" />
          <use href="#lsFlow" className="flow" fill="none" transform="translate(240 0) scale(-1 1)" />
        </svg>

        {points.map((pt, k) => (
          <button
            key={pt.id}
            type="button"
            className={`ls-dot${k === i ? " on" : ""}`}
            style={{ left: `${(pt.x / 240) * 100}%`, top: `${(pt.y / 580) * 100}%` }}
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
