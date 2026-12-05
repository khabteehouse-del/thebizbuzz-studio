"use client";

import { useState } from "react";
import { Btn } from "./ui";
import { brand, sessions } from "./data";

/* Preview form: opens the visitor's email app with the details filled in. */
export function BookForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name") ?? ""}`,
      `Phone: ${f.get("phone") ?? ""}`,
      `Session: ${f.get("session") ?? ""}`,
      `Preferred time: ${f.get("when") ?? ""}`,
      "",
      `${f.get("note") ?? ""}`,
    ].join("\n");
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(
      "Session request",
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="ls-form" onSubmit={onSubmit}>
      <label>
        <span>Your name</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        <span>Phone or WhatsApp</span>
        <input name="phone" inputMode="tel" autoComplete="tel" />
      </label>
      <label>
        <span>Session</span>
        <select name="session" defaultValue={sessions[0].name}>
          {sessions.map((s) => (
            <option key={s.id}>{s.name}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Preferred days and times</span>
        <input name="when" placeholder="Weekday evenings, Saturdays" />
      </label>
      <label className="wide">
        <span>Anything we should know</span>
        <textarea name="note" rows={3} />
      </label>
      <div className="wide act">
        <Btn label="Request my session" type="submit" variant="light" />
        {sent && <p role="status">Your email app should open with the request ready to send.</p>}
      </div>
    </form>
  );
}
