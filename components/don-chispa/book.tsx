"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { PHONE, TEL, img, packs, waLink } from "./data";
import { CallIcon, ChatIcon } from "./icons";

export function DcBook() {
  const [pack, setPack] = useState("fiesta");
  const [guests, setGuests] = useState(60);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const p = packs.find((x) => x.id === pack) ?? packs[0];
  const total = p.each * guests;

  /* No backend: the details open in WhatsApp, ready to send. */
  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = `Demo booking from the DON CHISPA website:\nName: ${name}\nDate: ${date}\nGuests: ${guests}\nPackage: ${p.name}\nEstimate: $${total.toLocaleString("en-US")}`;
    window.open(waLink(text), "_blank", "noopener");
  };

  return (
    <section className="dc-book" id="book">
      <div className="dc-wrap dc-book-row">
        <div className="dc-book-l">
          <h2 className="dc-h dc-h-light">Park the party at your place.</h2>
          <p className="dc-lead">Weddings, birthdays, office Fridays. The cart, the crew and the fire all come to you.</p>
          <img src={img("grill")} alt="Don Chispa grilling steak over tall flames at night" loading="lazy" />
        </div>
        <form onSubmit={send}>
          <fieldset>
            <legend>Pick a package</legend>
            {packs.map((x) => (
              <label key={x.id} className={x.id === pack ? "is-on" : ""}>
                <input type="radio" name="pack" value={x.id} checked={x.id === pack} onChange={() => setPack(x.id)} />
                <span><b>{x.name}</b><small>{x.text}</small></span>
                <strong>${x.each}<small> each</small></strong>
              </label>
            ))}
          </fieldset>
          <label className="dc-f">
            <span>Guests <b>{guests}</b></span>
            <input type="range" min={20} max={300} step={5} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
          </label>
          <div className="dc-two">
            <label className="dc-f">
              <span>Your name</span>
              <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="dc-f">
              <span>Event date</span>
              <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
          </div>
          <p className="dc-est">
            <span>Estimate</span> <b>${total.toLocaleString("en-US")}</b>
          </p>
          <button className="dc-tk dc-tk-lime" type="submit">
            <i><ChatIcon /></i>
            <span>Book on WhatsApp</span>
          </button>
          <a className="dc-tk dc-tk-yellow" href={`tel:${TEL}`}>
            <i><CallIcon /></i>
            <span>Call {PHONE}</span>
          </a>
        </form>
      </div>
    </section>
  );
}
