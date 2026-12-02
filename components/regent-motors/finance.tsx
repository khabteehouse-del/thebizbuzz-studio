"use client";

import { useState } from "react";
import { CUR, cars } from "./data";
import { Btn } from "./ui";

const money = (n: number) => `${CUR}${Math.round(n).toLocaleString("en-US")}`;

export function Finance() {
  const [carId, setCarId] = useState(cars[0].id);
  const [price, setPrice] = useState(cars[0].price);
  const [dep, setDep] = useState(20);
  const [months, setMonths] = useState(48);
  const apr = 6.9;

  const pick = (id: string) => {
    const c = cars.find((x) => x.id === id);
    setCarId(id);
    if (c) setPrice(c.price);
  };
  const deposit = (price * dep) / 100;
  const loan = price - deposit;
  const r = apr / 100 / 12;
  const monthly = r === 0 ? loan / months : (loan * r) / (1 - Math.pow(1 + r, -months));

  return (
    <div className="rm-fin">
      <div className="ctl">
        <label>
          <span>Choose your car</span>
          <select value={carId} onChange={(e) => pick(e.target.value)}>
            {cars.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Price <b>{money(price)}</b></span>
          <input type="range" min={40000} max={320000} step={1000} value={price} onChange={(e) => setPrice(+e.target.value)} />
        </label>
        <label>
          <span>Deposit <b>{dep}% ({money(deposit)})</b></span>
          <input type="range" min={0} max={60} step={5} value={dep} onChange={(e) => setDep(+e.target.value)} />
        </label>
        <label>
          <span>Term <b>{months} months</b></span>
          <input type="range" min={12} max={84} step={6} value={months} onChange={(e) => setMonths(+e.target.value)} />
        </label>
      </div>
      <div className="out">
        <p className="lab">Estimated monthly</p>
        <p className="tot">{money(monthly)}</p>
        <p className="meta">Borrowing {money(loan)} over {months} months at {apr}% APR</p>
        <Btn label="Get exact figures" href="#drive" size="lg" variant="gold" />
        <p className="fine">Sample estimate for the preview. Final rates depend on lender approval.</p>
      </div>
    </div>
  );
}
