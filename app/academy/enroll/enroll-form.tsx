"use client";

import { useRef, useState, type FormEvent } from "react";
import { enrollStudent } from "@/app/actions/academy";
import { CLASS_TIMES, CONTACTS, LEVELS, PLANS } from "@/lib/academy/plans";

type Plan = string;

export function EnrollForm() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [city, setCity] = useState("");
  const [plan, setPlan] = useState<Plan>("");
  const [level, setLevel] = useState("");
  const [laptop, setLaptop] = useState("");
  const [classTime, setClassTime] = useState("");
  const [company, setCompany] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const opened = useRef(Date.now());

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (name.trim().length < 2) return setError("Please enter your full name.");
    if (whatsapp.replace(/\D/g, "").length < 8) return setError("Please enter your WhatsApp number.");
    if (!plan) return setError("Please choose a masterclass, or pick \"Not sure yet\".");
    // A real person needs more than a couple of seconds to fill this in.
    if (Date.now() - opened.current < 3000) return setError("Please check your details and try again.");

    setBusy(true);
    try {
      const res = await enrollStudent({
        name,
        whatsapp,
        city,
        plan: plan === "undecided" ? "" : plan,
        level,
        laptop,
        classTime,
        company,
      });
      if (!res.ok) throw new Error(res.error);
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <section className="card done" aria-live="polite">
        <h2>Thank you, {name.trim().split(" ")[0]}. We have your details.</h2>
        <p>
          This is not a confirmed seat yet. The class dates and schedule will be announced shortly, and we will message
          you on WhatsApp with the class details and how to confirm your place.
        </p>
        <p className="mut">Questions in the meantime? Message either of us:</p>
        <div className="contacts">
          {CONTACTS.map((c) => (
            <a key={c.wa} className="contact" href={`https://wa.me/${c.wa}`} target="_blank" rel="noopener noreferrer">
              <b>{c.name}</b>
              <span>{c.role}</span>
              <em>{c.shown}</em>
            </a>
          ))}
        </div>
      </section>
    );
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>Your details</h2>

      <label className="field">
        <span>Full name</span>
        <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} />
      </label>

      <label className="field">
        <span>WhatsApp number</span>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0300 1234567"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          maxLength={25}
        />
      </label>

      <label className="field">
        <span>City</span>
        <input type="text" autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} maxLength={80} />
      </label>

      <fieldset className="field">
        <legend>Which masterclass interests you?</legend>
        <div className="plans">
          {PLANS.map((p) => (
            <label key={p.id} className={`plan${plan === p.id ? " on" : ""}`}>
              <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} />
              <b>{p.name}</b>
              <span>{p.level}</span>
            </label>
          ))}
          <label className={`plan${plan === "undecided" ? " on" : ""}`}>
            <input type="radio" name="plan" value="undecided" checked={plan === "undecided"} onChange={() => setPlan("undecided")} />
            <b>Not sure yet</b>
            <span>Guide me</span>
          </label>
        </div>
      </fieldset>

      <label className="field">
        <span>Your experience with AI</span>
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">Choose one</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="field">
        <legend>Do you have a laptop or PC?</legend>
        <div className="pills">
          {["yes", "no"].map((v) => (
            <label key={v} className={`pill${laptop === v ? " on" : ""}`}>
              <input type="radio" name="laptop" value={v} checked={laptop === v} onChange={() => setLaptop(v)} />
              {v === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Best time for classes</legend>
        <div className="pills">
          {CLASS_TIMES.map((t) => (
            <label key={t} className={`pill${classTime === t ? " on" : ""}`}>
              <input type="radio" name="time" value={t} checked={classTime === t} onChange={() => setClassTime(t)} />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Hidden from people. Bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
      </div>

      <p className="note">
        Submitting this form does not confirm a seat. Class dates will be announced shortly, and we will contact you on
        WhatsApp with the details.
      </p>

      {error ? (
        <p className="err" role="alert">
          {error}
        </p>
      ) : null}

      <button className="go" disabled={busy}>
        {busy ? "Sending..." : "Send my details"}
      </button>
    </form>
  );
}
