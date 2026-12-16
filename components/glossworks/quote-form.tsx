"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { PHONE, packages, vehicles } from "./data";

const DAYS = ["Tomorrow", "This weekend", "Next week", "Flexible"];

/* Demo form: nothing is sent anywhere. It shows a thank-you screen instead. */
export function GwBookForm() {
  const [sent, setSent] = useState(false);
  const [pkg, setPkg] = useState("full");
  const [veh, setVeh] = useState("sedan");
  const [day, setDay] = useState("Tomorrow");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ pkg: string; vehicle: string; note: string }>).detail;
      if (!d) return;
      setPkg(d.pkg);
      setVeh(d.vehicle);
      setNote(d.note);
      setSent(false);
    };
    window.addEventListener("gw-estimate", on);
    return () => window.removeEventListener("gw-estimate", on);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="gw-form gw-form-done">
        <div className="gw-done-mark" aria-hidden>
          <svg viewBox="0 0 24 24" width="40" height="40">
            <path d="M12 3 C16 8 19 11 19 14.5 A7 7 0 0 1 5 14.5 C5 11 8 8 12 3 Z" fill="#3fa6ff" />
            <path d="M9 14.5l2.2 2.2L15.5 12" stroke="#05070b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3>Thanks{name ? `, ${name.split(" ")[0]}` : ""}. You are booked in.</h3>
        <p>
          In a real project, a GLOSSWORKS detailer would text you within the hour to confirm the time. Need it sooner? Call {PHONE}.
        </p>
        <p className="gw-demo-note">Demo only. Nothing was sent and nothing was saved.</p>
        <button type="button" className="gw-btn gw-btn-line" onClick={() => setSent(false)}>
          <span>Book another</span>
        </button>
      </div>
    );
  }

  return (
    <form className="gw-form" onSubmit={submit}>
      <label>
        <span>Your name</span>
        <input required placeholder="Alex Morgan" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <div className="gw-form-row">
        <label>
          <span>Mobile</span>
          <input required inputMode="tel" placeholder="(480) 555-0100" />
        </label>
        <label>
          <span>ZIP code</span>
          <input required inputMode="numeric" placeholder="85254" />
        </label>
      </div>
      <div className="gw-form-row">
        <label>
          <span>Package</span>
          <select value={pkg} onChange={(e) => setPkg(e.target.value)}>
            {packages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Vehicle</span>
          <select value={veh} onChange={(e) => setVeh(e.target.value)}>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="gw-field">
        <span>When suits you?</span>
        <div className="gw-chips">
          {DAYS.map((d) => (
            <button key={d} type="button" className={`gw-chip ${d === day ? "is-on" : ""}`} onClick={() => setDay(d)}>
              <span>{d}</span>
            </button>
          ))}
        </div>
      </div>
      <label>
        <span>Anything we should know?</span>
        <textarea rows={3} placeholder="Gate code, pets, where to park the van..." value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <button type="submit" className="gw-btn gw-btn-chrome">
        <span>Request my detail</span>
      </button>
      <p className="gw-demo-note">Demo form. Nothing is sent or saved.</p>
    </form>
  );
}
