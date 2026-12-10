"use client";

import { useState, type FormEvent } from "react";
import { PasswordInput } from "@/components/shared/password-input";
import { consoleLogin } from "@/app/actions/academy";

export function Login() {
  const [pass, setPass] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function go(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMsg("");
    const res = await consoleLogin(pass);
    if (res.ok) {
      window.location.reload();
      return;
    }
    setBusy(false);
    setMsg(res.error);
  }

  return (
    <form className="card" onSubmit={go}>
      <h2>Console sign in</h2>
      <label className="field">
        <span>Passcode</span>
        <PasswordInput value={pass} onChange={setPass} />
      </label>
      {msg ? <p className="err">{msg}</p> : null}
      <button className="go" disabled={busy || !pass}>
        {busy ? "Checking..." : "Open console"}
      </button>
    </form>
  );
}
