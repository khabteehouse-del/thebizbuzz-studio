"use client";

import { useState } from "react";
import type { FormEvent } from "react";

/* Demo ZIP check: any 5 digit ZIP starting with 85 counts as covered. Nothing is sent anywhere. */
export function GwZipCheck() {
  const [zip, setZip] = useState("");
  const [res, setRes] = useState<"" | "yes" | "no" | "bad">("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const z = zip.trim();
    if (!/^\d{5}$/.test(z)) return setRes("bad");
    setRes(z.startsWith("85") ? "yes" : "no");
  };

  return (
    <form className="gw-zip" onSubmit={submit}>
      <label>
        <span>Your ZIP code</span>
        <div className="gw-zip-row">
          <input
            inputMode="numeric"
            maxLength={5}
            placeholder="85254"
            value={zip}
            onChange={(e) => {
              setZip(e.target.value.replace(/\D/g, ""));
              setRes("");
            }}
          />
          <button type="submit" className="gw-btn gw-btn-chrome">
            <span>Check</span>
          </button>
        </div>
      </label>
      {res === "yes" && (
        <p className="gw-zip-res gw-zip-yes">
          <b>Yes, we come to you.</b> The van can reach {zip} this week.{" "}
          <a href="#book">Book a detail</a>
        </p>
      )}
      {res === "no" && (
        <p className="gw-zip-res gw-zip-no">
          <b>Not yet.</b> {zip} is outside the Phoenix Valley. Call us and we will tell you if a detailer is nearby.
        </p>
      )}
      {res === "bad" && <p className="gw-zip-res gw-zip-no">Please type a 5 digit ZIP code.</p>}
      <p className="gw-demo-note">Try 85254 (covered) or 90210 (not covered). Demo only.</p>
    </form>
  );
}
