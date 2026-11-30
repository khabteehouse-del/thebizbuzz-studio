"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { menu, img, fallback, picFor } from "./data";

const pics = ["starter", "main", "dessert", "drinks", "chef", "kitchen", "ingredients"];

export function MenuTabs() {
  const [key, setKey] = useState(menu[0].key);
  const cur = menu.find((m) => m.key === key) ?? menu[0];
  const [pic, setPic] = useState(picFor(menu[0].key, menu[0].items[0].n));

  const choose = (k: string) => {
    const c = menu.find((m) => m.key === k) ?? menu[0];
    setKey(k);
    setPic(picFor(k, c.items[0].n));
  };

  return (
    <div className="aa-mx" data-reveal>
      <div className="aa-pills" role="tablist" aria-label="Menu sections">
        {menu.map((m, i) => (
          <button
            key={m.key}
            role="tab"
            aria-selected={m.key === key}
            className={m.key === key ? "on" : ""}
            onClick={() => choose(m.key)}
          >
            <i>0{i + 1}</i>{m.label}
          </button>
        ))}
      </div>

      <div className="aa-mgrid">
        <div className="aa-mprev" aria-hidden>
          {pics.map((p) => (
            <div key={p} className={`pv${p === pic ? " on" : ""}`} style={{ backgroundImage: `url(${img(p)}), ${fallback}` }} />
          ))}
          <span className="cap">{cur.label}</span>
        </div>

        <div className="aa-mlist">
          <p className="aa-menunote">{cur.note}</p>
          <ul className="aa-items" key={cur.key}>
            {cur.items.map((it, i) => (
              <li
                key={it.n}
                tabIndex={0}
                style={{ ["--i" as string]: i } as CSSProperties}
                onMouseEnter={() => setPic(picFor(cur.key, it.n))}
                onFocus={() => setPic(picFor(cur.key, it.n))}
                onClick={() => setPic(picFor(cur.key, it.n))}
              >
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
      </div>
    </div>
  );
}
