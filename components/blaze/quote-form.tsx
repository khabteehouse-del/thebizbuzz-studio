"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { PHONE, svcs } from "./data";

/* Demo form: nothing is sent anywhere. It shows a thank-you screen instead. */
export function BzQuoteForm() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState("driveway");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ service: string; note: string }>).detail;
      if (!d) return;
      setService(d.service);
      setNote(d.note);
      setSent(false);
    };
    window.addEventListener("bz-estimate", on);
    return () => window.removeEventListener("bz-estimate", on);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bz-form bz-form-done">
        <div className="bz-done-bolt" aria-hidden>
          <svg viewBox="0 0 24 24" width="44" height="44">
            <path d="M13 2 5 14h6l-2 8 10-13h-6l2-7z" fill="#ff6a1a" />
          </svg>
        </div>
        <h3>Thanks{name ? `, ${name.split(" ")[0]}` : ""}. You are on the list.</h3>
        <p>
          In a real project, a Blaze crew lead would call you within the hour with a firm price. Need it faster? Call {PHONE}.
        </p>
        <p className="bz-demo-note">Demo only. Nothing was sent and nothing was saved.</p>
        <button type="button" className="bz-btn bz-btn-ghost" onClick={() => setSent(false)}>
          <span>Send another</span>
        </button>
      </div>
    );
  }

  return (
    <form className="bz-form" onSubmit={submit}>
      <label>
        <span>Your name</span>
        <input required placeholder="Alex Morgan" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <div className="bz-form-row">
        <label>
          <span>Phone</span>
          <input required inputMode="tel" placeholder="(813) 555-0100" />
        </label>
        <label>
          <span>ZIP code</span>
          <input required inputMode="numeric" placeholder="33511" />
        </label>
      </div>
      <label>
        <span>What needs washing?</span>
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {svcs.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Anything we should know?</span>
        <textarea rows={3} placeholder="Gate code, pets, stains, best day..." value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <button type="submit" className="bz-btn bz-btn-fire">
        <span>Send my free quote request</span>
      </button>
      <p className="bz-demo-note">Demo form. Nothing is sent or saved.</p>
    </form>
  );
}
