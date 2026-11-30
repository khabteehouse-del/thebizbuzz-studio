"use client";

import { useState } from "react";
import { Btn } from "./ui";

export function ReserveForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="aa-done">
        <h3>Thank you.</h3>
        <p>This is a demo form, so nothing was sent. On the live site this goes to the host stand and a confirmation follows within the hour.</p>
        <button className="aa-link" onClick={() => setDone(false)}>Back to the form</button>
      </div>
    );
  }

  return (
    <form
      className="aa-form"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label>Name<input required name="name" autoComplete="name" /></label>
      <label>Phone<input required name="phone" type="tel" autoComplete="tel" /></label>
      <label>Date<input required name="date" type="date" /></label>
      <label>Time
        <select name="time" defaultValue="19:30">
          {["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>Guests
        <select name="guests" defaultValue="2">
          {[1, 2, 3, 4, 5, 6, 7, 8, "9 to 14 (private room)"].map((g) => (
            <option key={String(g)}>{g}</option>
          ))}
        </select>
      </label>
      <label>Occasion
        <select name="occasion" defaultValue="">
          <option value="">None</option>
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Business dinner</option>
          <option>Chef&apos;s table</option>
        </select>
      </label>
      <label className="wide">Notes or allergies<textarea name="notes" rows={3} /></label>
      <div className="wide"><Btn label="Request a table" type="submit" /></div>
    </form>
  );
}
