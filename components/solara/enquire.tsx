"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { villas } from "./data";
import { Rise } from "./ui";

const arranged = [
  "Seaplane transfer timed to your flight",
  "A personal island host from the first message",
  "The villa matched to your dates and party",
  "Your first days planned around the tide",
];

/* Reservation enquiry. A demonstration: nothing is sent anywhere, and the page says so. */
export function Enquire() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [villa, setVilla] = useState("");

  /* Any "Enquire about this villa" link pre-selects that villa. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-villa]");
      if (a?.dataset.villa) {
        setVilla(a.dataset.villa);
        setSent(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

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
          <p className="sl-eyebrow">21:30 · Reservations</p>
          <h2>
            Tell us when the
            <br />
            <em>sun should find you.</em>
          </h2>
          <p>
            Share your dates and our reservations team replies within a few hours with availability, seaplane times
            and a quiet word on the best villa for you.
          </p>
          <ul className="arr">
            {arranged.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>

        {sent ? (
          <div className="done" role="status">
            <h3>Thank you{name ? `, ${name}` : ""}.</h3>
            <p>
              In a real SOLARA site, your island host would now reply with availability{villa ? ` for the ${villa}` : ""}.
              This is a BizBuzz demonstration, so no message was sent.
            </p>
            <button type="button" className="again" onClick={() => setSent(false)}>
              Send another enquiry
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
                <select name="villa" value={villa} onChange={(e) => setVilla(e.target.value)}>
                  <option value="">Help me choose</option>
                  {villas.map((v) => (
                    <option key={v.name} value={v.name}>{v.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="submit">
              <Rise type="submit" tone="gold">Send enquiry</Rise>
              <p className="note">Demonstration site. Enquiries are not sent or stored.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
