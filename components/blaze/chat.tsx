"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { PHONE } from "./data";

type Msg = { from: "bot" | "me"; text: string; link?: { href: string; label: string } };

const CHIPS = ["Get a price", "Do you do roofs?", "Service areas", "Book a visit"];

function reply(raw: string): Msg {
  const t = raw.toLowerCase();
  if (/(price|cost|how much|quote|estimate)/.test(t))
    return { from: "bot", text: "Use the price check. Pick the surface, slide the size and you get a range in seconds.", link: { href: "#estimate", label: "Open price check" } };
  if (/(roof|shingle|moss)/.test(t))
    return { from: "bot", text: "Yes. We soft-wash roofs with a gentle mix and low pressure. No blasting, so your shingles stay safe." };
  if (/(pool|cage|lanai|screen)/.test(t))
    return { from: "bot", text: "Pool cages and lanais are a favorite. We clean the frame, screens and the deck around the pool." };
  if (/(area|where|zip|brandon|tampa|city|near)/.test(t))
    return { from: "bot", text: "We cover Tampa, Brandon, Riverview, Wesley Chapel, Lutz, Clearwater, St. Petersburg and nearby.", link: { href: "#areas", label: "See all areas" } };
  if (/(book|visit|appointment|schedule|when|available)/.test(t))
    return { from: "bot", text: "Most weeks we have openings within 3 to 5 days. Send a quick request and a crew lead will call you.", link: { href: "#quote", label: "Free quote form" } };
  if (/(guarantee|warranty|insured|licen)/.test(t))
    return { from: "bot", text: "We are insured, and every job has a free re-wash promise if a spot is missed." };
  if (/(hour|open|time)/.test(t))
    return { from: "bot", text: "Monday to Saturday, 7am to 7pm. Emergency re-washes before an event are possible, just call." };
  return { from: "bot", text: `I only know the basics in this demo. Call us on ${PHONE} or send the quote form and a real person will help.`, link: { href: "#quote", label: "Free quote form" } };
}

export function BzChat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi, I am the Blaze assistant. What can I help you wash today?" },
  ]);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);

  const ask = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    setMsgs((m) => [...m, { from: "me", text: clean }]);
    setText("");
    window.setTimeout(() => setMsgs((m) => [...m, reply(clean)]), 450);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
  };

  return (
    <div className={`bz-chat ${open ? "is-open" : ""}`}>
      {open && (
        <div className="bz-chat-panel" role="dialog" aria-label="Blaze assistant">
          <div className="bz-chat-head">
            <b>Blaze assistant</b>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              &times;
            </button>
          </div>
          <div className="bz-chat-body">
            {msgs.map((m, i) => (
              <div key={i} className={`bz-msg bz-msg-${m.from}`}>
                <p>{m.text}</p>
                {m.link && (
                  <a href={m.link.href} onClick={() => setOpen(false)}>
                    {m.link.label} &rarr;
                  </a>
                )}
              </div>
            ))}
            <div ref={end} />
          </div>
          <div className="bz-chat-chips">
            {CHIPS.map((c) => (
              <button key={c} type="button" onClick={() => ask(c)}>
                {c}
              </button>
            ))}
          </div>
          <form className="bz-chat-form" onSubmit={submit}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about price, roofs, areas..." />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button type="button" className="bz-chat-fab" onClick={() => setOpen((o) => !o)} aria-label="Chat with Blaze">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
          <path d="M4 4h16v12H8l-4 4V4z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
