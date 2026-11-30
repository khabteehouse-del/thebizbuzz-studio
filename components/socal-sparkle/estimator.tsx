"use client";

import { useEffect, useRef, useState } from "react";
import { addons, brand, services, sizes } from "./data";
import type { ServiceId } from "./data";
import { Btn } from "./ui";

function useTween(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const a = from.current;
    const t0 = performance.now();
    let raf = 0;
    const run = (t: number) => {
      const p = Math.min(1, (t - t0) / 450);
      const val = Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3)));
      setV(val);
      from.current = val;
      if (p < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export function Estimator() {
  const [svc, setSvc] = useState<ServiceId>("basic");
  const [size, setSize] = useState(1);
  const [weekly, setWeekly] = useState(false);
  const [extra, setExtra] = useState<Record<string, number>>({});

  useEffect(() => {
    const onPick = (e: Event) => {
      const id = (e as CustomEvent<ServiceId>).detail;
      if (id) {
        setSvc(id);
        if (id !== "basic") setWeekly(false);
      }
    };
    window.addEventListener("sc-pick", onPick);
    return () => window.removeEventListener("sc-pick", onPick);
  }, []);

  const s = services.find((x) => x.id === svc) ?? services[0];
  const base = s.prices[size];
  const canWeekly = svc === "basic";
  const useWeekly = canWeekly && weekly;
  const clean = useWeekly ? Math.floor(base * 0.9) : base;
  const extras = addons.reduce((sum, a) => sum + (extra[a.id] || 0) * a.price, 0);
  const total = clean + extras;
  const shown = useTween(total);

  const setQty = (id: string, q: number) =>
    setExtra((p) => ({ ...p, [id]: Math.max(0, Math.min(9, q)) }));

  const lines = [
    `Hi SoCal Sparkle, I would like a quote.`,
    `Service: ${s.name}${useWeekly ? " (weekly)" : ""}`,
    `Home size: ${sizes[size]}`,
    ...addons.filter((a) => extra[a.id]).map((a) => `Add-on: ${a.name} x${extra[a.id]}`),
    `Estimated price: $${total}`,
  ];
  const smsHref = `sms:${brand.smsNumber}?&body=${encodeURIComponent(lines.join("\n"))}`;

  return (
    <div className="sc-est sc-tilt-off">
      <div className="col form">
        <div className="grp">
          <p className="lab"><b>1</b> Choose a service</p>
          <div className="chips">
            {services.map((x) => (
              <button
                key={x.id}
                type="button"
                className={`sc-chip${svc === x.id ? " on" : ""}`}
                onClick={() => {
                  setSvc(x.id);
                  if (x.id !== "basic") setWeekly(false);
                }}
              >
                {x.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grp">
          <p className="lab"><b>2</b> Home size</p>
          <div className="chips">
            {sizes.map((x, i) => (
              <button
                key={x}
                type="button"
                className={`sc-chip${size === i ? " on" : ""}`}
                onClick={() => setSize(i)}
              >
                {x}
              </button>
            ))}
          </div>
        </div>

        {canWeekly && (
          <div className="grp">
            <p className="lab"><b>3</b> How often</p>
            <div className="chips">
              <button type="button" className={`sc-chip${!weekly ? " on" : ""}`} onClick={() => setWeekly(false)}>
                One time
              </button>
              <button type="button" className={`sc-chip${weekly ? " on" : ""}`} onClick={() => setWeekly(true)}>
                Weekly <span className="save">save 10%</span>
              </button>
            </div>
          </div>
        )}

        <div className="grp">
          <p className="lab"><b>{canWeekly ? 4 : 3}</b> Add-ons</p>
          <div className="adds">
            {addons.map((a) => {
              const q = extra[a.id] || 0;
              return (
                <div key={a.id} className={`add${q ? " on" : ""}`}>
                  <div>
                    <p className="n">{a.name}</p>
                    <p className="p">+${a.price}</p>
                  </div>
                  {a.qty ? (
                    <div className="step">
                      <button type="button" aria-label={`Less ${a.name}`} onClick={() => setQty(a.id, q - 1)}>-</button>
                      <span>{q}</span>
                      <button type="button" aria-label={`More ${a.name}`} onClick={() => setQty(a.id, q + 1)}>+</button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className={`tog${q ? " on" : ""}`}
                      aria-pressed={q > 0}
                      aria-label={a.name}
                      onClick={() => setQty(a.id, q ? 0 : 1)}
                    >
                      <i />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="col result">
        <p className="eyebrow">Your estimate</p>
        <p className="price" aria-live="polite">
          <sup>$</sup>
          {shown}
        </p>
        <p className="what">
          {s.name}
          {useWeekly ? ", weekly" : ""} · {sizes[size]}
        </p>
        <ul className="brk">
          <li><span>{s.name}</span><span>${clean}</span></li>
          {addons.filter((a) => extra[a.id]).map((a) => (
            <li key={a.id}>
              <span>{a.name}{extra[a.id] > 1 ? ` x${extra[a.id]}` : ""}</span>
              <span>${extra[a.id] * a.price}</span>
            </li>
          ))}
          <li className="tot"><span>Total</span><span>${total}</span></li>
        </ul>
        <Btn label="Text this quote" href={smsHref} variant="gold" size="lg" />
        <p className="fine">Flat price. No hidden fees. We reply within the hour.</p>
      </div>
    </div>
  );
}
