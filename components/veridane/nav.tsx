"use client";

import { useState } from "react";
import { Logo } from "@/components/veridane/logo";
import { nav } from "@/components/veridane/data";

export function VdNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="vd-nav">
      <div className="vd-nav-in">
        <a href="/veridane" aria-label="Veridane University home" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav className={`vd-links${open ? " is-open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="/veridane/apply" className="vd-btn vd-btn-sm vd-links-cta" onClick={() => setOpen(false)}>
            Apply now
          </a>
        </nav>
        <button
          type="button"
          className="vd-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
