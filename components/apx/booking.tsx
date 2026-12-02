"use client";

import { useState } from "react";
import { Btn } from "./ui";

const goals = ["44 Day Challenge", "Fat loss", "Muscle gain", "Body shaping", "Physio and recovery", "Not sure yet"];

export function Booking() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="ax-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <div className="ok" role="status">
          <p className="big">You are in.</p>
          <p>A counsellor will confirm your free trial day shortly. (Demo: not yet connected to the club.)</p>
        </div>
      ) : (
        <>
          <label><span>Your name</span><input required name="name" autoComplete="name" placeholder="Full name" /></label>
          <label><span>Phone or WhatsApp</span><input required name="phone" autoComplete="tel" inputMode="tel" placeholder="+00 000 0000000" /></label>
          <label>
            <span>Your goal</span>
            <select name="goal" defaultValue={goals[0]}>
              {goals.map((g) => (<option key={g} value={g}>{g}</option>))}
            </select>
          </label>
          <label><span>Preferred day</span><input type="date" name="day" /></label>
          <Btn label="Book my free trial" type="submit" size="lg" />
        </>
      )}
    </form>
  );
}
