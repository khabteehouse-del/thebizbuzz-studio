"use client";

import { useState } from "react";
import { cars } from "./data";
import { Btn } from "./ui";

export function Booking() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="rm-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <div className="ok" role="status">
          <p className="big">Request received.</p>
          <p>A Regent specialist will confirm your private drive shortly. (Demo: not yet connected to the dealership.)</p>
        </div>
      ) : (
        <>
          <label><span>Your name</span><input required name="name" autoComplete="name" placeholder="Full name" /></label>
          <label><span>Phone or WhatsApp</span><input required name="phone" autoComplete="tel" inputMode="tel" placeholder="+00 000 0000000" /></label>
          <label>
            <span>Car</span>
            <select name="car" defaultValue={cars[0].id}>
              {cars.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
            </select>
          </label>
          <label><span>Preferred day</span><input type="date" name="day" /></label>
          <Btn label="Request my drive" type="submit" size="lg" variant="gold" />
        </>
      )}
    </form>
  );
}
