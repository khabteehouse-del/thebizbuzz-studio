"use client";

import Image from "next/image";
import { useState } from "react";
import { ALT, IMG } from "@/components/veridane/data";
import { facDetail } from "@/components/veridane/data2";

function Panel({ i }: { i: number }) {
  const f = facDetail[i];
  return (
    <div className="vd-pg-panel">
      <div className="vd-pg-photo">
        <Image src={`${IMG}/${f.img}.webp`} alt={ALT[f.img]} fill sizes="(max-width: 900px) 90vw, 30vw" unoptimized />
        <span>{f.count}</span>
      </div>
      <div className="vd-pg-info">
        <p>{f.blurb}</p>
        <ul>
          {f.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <dl>
          <div>
            <dt>Tuition</dt>
            <dd>{f.fee}</dd>
          </div>
          <div>
            <dt>Intake</dt>
            <dd>{f.intake}</dd>
          </div>
        </dl>
        <a href="/veridane/apply" className="vd-btn vd-btn-sm">
          Apply to this faculty
        </a>
      </div>
    </div>
  );
}

export function Programmes() {
  const [on, setOn] = useState(0);
  const cur = on < 0 ? 0 : on;
  return (
    <div className="vd-pg">
      <div className="vd-pg-desk">
        <ul className="vd-pg-list">
          {facDetail.map((f, i) => (
            <li key={f.name}>
              <button type="button" className={i === cur ? "is-on" : ""} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <b>{f.name}</b>
                <i aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <div key={cur} className="vd-pg-stage">
          <Panel i={cur} />
        </div>
      </div>

      <div className="vd-pg-mob">
        {facDetail.map((f, i) => (
          <div key={f.name} className={`vd-pg-acc${i === on ? " is-on" : ""}`}>
            <button type="button" onClick={() => setOn(i === on ? -1 : i)} aria-expanded={i === on}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <b>{f.name}</b>
              <i aria-hidden="true" />
            </button>
            {i === on ? <Panel i={i} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
