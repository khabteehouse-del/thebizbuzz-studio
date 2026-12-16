"use client";

import { useState, type FormEvent } from "react";
import { programmes } from "@/components/veridane/data";

/* Demo form: it only validates and shows a thank you screen. Nothing is sent or stored. */
export function ApplyForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setName(String(data.get("name") ?? "").trim());
    setSent(true);
  }

  if (sent) {
    return (
      <div className="vd-form vd-form-done" role="status">
        <div className="vd-tick" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2>Thank you{name ? `, ${name.split(" ")[0]}` : ""}.</h2>
        <p>Your application has been received. An admissions adviser will message you within two working days.</p>
        <p className="vd-form-demo">This is a demo. Nothing was sent or stored.</p>
        <a href="/veridane" className="vd-btn">Back to the home page</a>
      </div>
    );
  }

  return (
    <form className="vd-form" onSubmit={onSubmit}>
      <label>
        <span>Full name</span>
        <input name="name" type="text" required autoComplete="name" placeholder="Your full name" />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </label>
      <label>
        <span>Programme</span>
        <select name="programme" required defaultValue="">
          <option value="" disabled>
            Choose a programme
          </option>
          {programmes.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Intake</span>
        <select name="intake" required defaultValue="">
          <option value="" disabled>
            Choose an intake
          </option>
          <option>Spring (closes 28 February)</option>
          <option>Autumn (closes 30 June)</option>
        </select>
      </label>
      <label className="vd-form-wide">
        <span>Message (optional)</span>
        <textarea name="message" rows={4} placeholder="Tell us about yourself, or write Tour to book a campus visit." />
      </label>
      <button type="submit" className="vd-btn vd-form-wide">
        Submit application
      </button>
      <p className="vd-form-demo vd-form-wide">This is a demo form. Nothing is sent or stored.</p>
    </form>
  );
}
