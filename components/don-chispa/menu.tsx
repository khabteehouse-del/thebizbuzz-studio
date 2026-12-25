"use client";

import { useState } from "react";
import type { PointerEvent } from "react";
import { combo, img, menu, waLink } from "./data";
import type { Item } from "./data";
import { Cheese } from "./cheese";
import { Crumbs } from "./crumbs";
import { Drops } from "./drops";
import { FoodSteam, SugarGlints } from "./extras";
import { ChatIcon, Heat } from "./icons";

const all = [...menu, combo];

const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType === "touch") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
};
const rest = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

export function DcMenu() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const put = (id: string, n: number) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + n) }));

  const lines = all.filter((i) => cart[i.id]);
  const total = lines.reduce((s, i) => s + i.price * cart[i.id], 0);
  const count = lines.reduce((s, i) => s + cart[i.id], 0);
  const text = `Demo order from the DON CHISPA website:\n${lines.map((i) => `${cart[i.id]} x ${i.name}`).join("\n")}\nTotal: $${total}`;

  const qty = (i: Item) =>
    cart[i.id] ? (
      <span className="dc-qty">
        <button type="button" onClick={() => put(i.id, -1)} aria-label={`Remove one ${i.name}`}>&minus;</button>
        <b aria-live="polite">{cart[i.id]}</b>
        <button type="button" onClick={() => put(i.id, 1)} aria-label={`Add one more ${i.name}`}>+</button>
      </span>
    ) : (
      <button type="button" className="dc-add" onClick={() => put(i.id, 1)} aria-label={`Add ${i.name} to my order`}>
        Add
      </button>
    );

  return (
    <section className="dc-menu" id="menu">
      <div className="dc-wrap">
        <h2 className="dc-h dc-h-light">Go on, drool.</h2>
        <p className="dc-lead">Tap what you want, then send the order on WhatsApp. Pick it up hot at the cart.</p>
        <div className="dc-grid">
          {menu.map((i) => (
            <article key={i.id} className={`dc-card dc-${i.tone} dc-is-${i.id}`} onPointerMove={tilt} onPointerLeave={rest}>
              <div className="dc-pic">
                <span className="dc-pic-in">
                  <img src={img(i.pic)} alt={i.name} loading="lazy" decoding="async" />
                  {(i.id === "tacos" || i.id === "dog") && <FoodSteam of={i.id} />}
                  {i.id === "churros" && <SugarGlints />}
                </span>
              </div>
              {(i.id === "burger" || i.id === "fries") && <Cheese of={i.id} />}
              {i.id === "burrito" && <Crumbs kind="filling" />}
              {i.id === "dog" && <Crumbs kind="sizzle" />}
              <div className="dc-card-b">
                <h3>{i.name}</h3>
                <p>{i.text}</p>
                <Heat n={i.heat} />
                <div className="dc-buy">
                  <strong>${i.price}</strong>
                  {qty(i)}
                </div>
              </div>
            </article>
          ))}
        </div>
        <article className="dc-combo dc-yellow">
          <div className="dc-combo-pic">
            <Drops src={img(combo.pic)} alt="Grilled street corn, churros and an icy lime cooler" />
          </div>
          <div className="dc-combo-b">
            <h3>{combo.name}</h3>
            <p>{combo.text}</p>
            <Heat n={combo.heat} />
            <div className="dc-buy">
              <strong>${combo.price}</strong>
              {qty(combo)}
            </div>
          </div>
        </article>
      </div>
      {count > 0 && (
        <div className="dc-order">
          <span>
            <b>{count}</b> {count === 1 ? "item" : "items"}, <b>${total}</b>
          </span>
          <a className="dc-tk dc-tk-lime" href={waLink(text)} target="_blank" rel="noopener noreferrer">
            <i><ChatIcon /></i>
            <span>Send order</span>
          </a>
        </div>
      )}
    </section>
  );
}
