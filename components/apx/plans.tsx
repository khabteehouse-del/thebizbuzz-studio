"use client";

import { useState } from "react";
import { CUR, plans } from "./data";
import { Btn } from "./ui";

export function Plans() {
  const [yearly, setYearly] = useState(false);
  return (
    <div className="ax-plans">
      <div className="toggle" role="group" aria-label="Billing">
        <button type="button" className={!yearly ? "on" : ""} onClick={() => setYearly(false)}>Monthly</button>
        <button type="button" className={yearly ? "on" : ""} onClick={() => setYearly(true)}>Yearly <em>save 20%</em></button>
      </div>
      <div className="grid">
        {plans.map((p, i) => {
          const price = yearly ? Math.round(p.m * 0.8) : p.m;
          return (
            <article key={p.id} className={`plan${p.hot ? " hot" : ""}`} data-slide={i === 0 ? "l" : i === 2 ? "r" : "u"}>
              {p.hot && <span className="flag">Most chosen</span>}
              <h3>{p.name}</h3>
              <p className="price">
                <span className="cur">{CUR}</span>
                <b>{price}</b>
                <span className="per">/ month</span>
              </p>
              <ul>
                {p.pts.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Btn label={`Join ${p.name}`} href="#trial" variant={p.hot ? "solid" : "ghost"} />
            </article>
          );
        })}
      </div>
      <p className="note">Sample prices for this preview. Final plans and rates are set by the club.</p>
    </div>
  );
}
