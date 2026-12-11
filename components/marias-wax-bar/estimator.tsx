"use client";

import { useEffect, useState } from "react";
import { menu, type ServiceId } from "./data";
import { Btn } from "./ui";

const pound = (n: number) => `£${n}`;

export function Estimator() {
  const [sel, setSel] = useState<ServiceId[]>(["underarm", "full"]);

  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<ServiceId>).detail;
      setSel((s) => (s.includes(id) ? s : [...s, id]));
    };
    window.addEventListener("bw-pick", on);
    return () => window.removeEventListener("bw-pick", on);
  }, []);

  const chosen = menu.filter((m) => sel.includes(m.id));
  const subtotal = chosen.reduce((a, m) => a + m.price, 0);
  const mins = chosen.reduce((a, m) => a + m.mins, 0);
  const combo = chosen.length >= 3 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - combo;
  const toggle = (id: ServiceId) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="bw-est">
      <div className="pick">
        {menu.map((m) => {
          const on = sel.includes(m.id);
          return (
            <button key={m.id} type="button" className={`opt${on ? " on" : ""}`} aria-pressed={on} onClick={() => toggle(m.id)}>
              <span className="tick" aria-hidden>{on ? "✓" : "+"}</span>
              <span className="nm">{m.name}</span>
              <span className="pr">{pound(m.price)}<small>{m.mins} min</small></span>
            </button>
          );
        })}
      </div>
      <div className="sum">
        <p className="lab">Your wax</p>
        <p className="tot">{pound(total)}</p>
        <p className="meta">
          {chosen.length === 0 ? "Pick a treatment to start" : `${chosen.length} treatment${chosen.length > 1 ? "s" : ""}, about ${mins} min`}
        </p>
        {combo > 0 && <p className="save">Combo saving of {pound(combo)} applied</p>}
        <Btn label="Request this booking" href="#book" size="lg" variant="gold" />
        <p className="fine">Sample prices for the preview. Final menu is set by Maria.</p>
      </div>
    </div>
  );
}
