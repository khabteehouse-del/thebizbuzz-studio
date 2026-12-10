"use client";

import { useState } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function PasswordInput({ value, onChange }: Props) {
  const [show, setShow] = useState(false);
  return (
    <span style={{ position: "relative", display: "block" }}>
      <input
        type={show ? "text" : "password"}
        autoComplete="current-password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", paddingRight: 64 }}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide passcode" : "Show passcode"}
        style={{
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          background: "transparent",
          border: 0,
          color: "inherit",
          cursor: "pointer",
          fontSize: 13,
          fontWeight: 600,
          padding: "6px 8px",
          opacity: 0.85,
        }}
      >
        {show ? "Hide" : "Show"}
      </button>
    </span>
  );
}
