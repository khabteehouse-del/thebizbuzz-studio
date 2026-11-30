"use client";

import { useState } from "react";
import { menu } from "./data";

export function MenuTabs() {
  const [key, setKey] = useState(menu[0].key);
  const cur = menu.find((m) => m.key === key) ?? menu[0];

  return (
    <div className="aa-menutabs" data-reveal>
      <div className="aa-tabs" role="tablist" aria-label="Menu sections">
        {menu.map((m) => (
          <button
            key={m.key}
            role="tab"
            aria-selected={m.key === key}
            className={m.key === key ? "on" : ""}
            onClick={() => setKey(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <p className="aa-menunote">{cur.note}</p>
      <ul className="aa-items" key={cur.key}>
        {cur.items.map((it) => (
          <li key={it.n}>
            <div className="row">
              <h3>{it.n}</h3>
              <span className="dots" aria-hidden />
              <span className="price">{it.p}</span>
            </div>
            <p>
              {it.d}
              {it.t ? <b className={it.t === "Signature" ? "sig" : ""}>{it.t}</b> : null}
            </p>
          </li>
        ))}
      </ul>
      <p className="aa-legend">V vegetarian · GF gluten free · Please tell us about any allergy. Prices in USD, placeholder.</p>
    </div>
  );
}
