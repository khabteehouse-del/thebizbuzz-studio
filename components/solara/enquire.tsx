"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { villas } from "./data";

/* Reservation enquiry. This is a demo: nothing is sent anywhere. */
export function Enquire() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setName(String(data.get("name") || "").split(" ")[0]);
    setSent(true);
  };

  return (
    <section id="enquire" className="sl-enquire">
      <div className="sl-wrap">
        <div className="lead" data-reveal>
          <p className="sl-eyebrow">Reservations</p>
          <h2>
            Tell us when the
            <br />
            <em>sun should find you.</em>
          </h2>
          <p>
            Our reservations team replies within a few hours with availability, seaplane times and a quiet word on
            the best villa for your dates.
          </p>
        </div>

        {sent ? (
          <div className="done" role="status">
            <h3>Thank you{name ? `, ${name}` : ""}.</h3>
            <p>Your enquiry is with our reservations team. This is a demo site, so no message was actually sent.</p>
            <button type="button" className="sl-go light" onClick={() => setSent(false)}>
              <span>Send another enquiry</span>
            </button>
          </div>
        ) : (
          <form onSubmit={submit} data-reveal>
            <label>
              <span>Full name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
            </label>
            <div className="two">
              <label>
                <span>Arrival</span>
                <input name="arrive" type="date" required />
              </label>
              <label>
                <span>Nights</span>
                <select name="nights" defaultValue="5">
                  {[3, 4, 5, 6, 7, 10, 14].map((n) => (
                    <option key={n} value={n}>{n} nights</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="two">
              <label>
                <span>Guests</span>
                <select name="guests" defaultValue="2">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Villa</span>
                <select name="villa" defaultValue="">
                  <option value="">Help me choose</option>
                  {villas.map((v) => (
                    <option key={v.name} value={v.name}>{v.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <button type="submit" className="sl-go light submit">
              <span>Send enquiry</span>
              <svg viewBox="0 0 40 10" aria-hidden>
                <path d="M0 5h37M33 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
