"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { PHONE, qa } from "./data";

type Msg = { from: "bot" | "me"; text: string; link?: { href: string; label: string } };

const CHIPS = ["Get a price", "Ceramic coating?", "Do you cover my area?", "Book a visit"];

function reply(raw: string): Msg {
  const t = raw.toLowerCase();
  if (/(price|cost|how much|quote|estimate)/.test(t)) return { from: "bot", text: qa[0].a, link: qa[0].link };
  if (/(ceramic|coat|correction|polish)/.test(t)) return { from: "bot", text: qa[1].a, link: qa[1].link };
  if (/(area|where|zip|scottsdale|tempe|chandler|mesa|near|cover)/.test(t)) return { from: "bot", text: qa[2].a, link: qa[2].link };
  if (/(book|visit|appointment|schedule|when|available)/.test(t)) return { from: "bot", text: qa[3].a, link: qa[3].link };
  if (/(club|member|monthly|subscription|plan)/.test(t)) return { from: "bot", text: qa[4].a, link: qa[4].link };
  if (/(hour|open|time)/.test(t)) return { from: "bot", text: "Monday to Saturday, 7am to 7pm. Early morning slots fill first in summer." };
  if (/(interior|seat|leather|pet|smell|odor)/.test(t)) return { from: "bot", text: "Yes. Full Detail covers steam cleaning, deep vacuum and leather care. Pet hair and odor treatments are add-ons." };
  return { from: "bot", text: `I only know the basics in this demo. Call ${PHONE} or send the booking form and a real person will help.`, link: { href: "#book", label: "Book a detail" } };
}

export function GwChat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi, I am the GLOSSWORKS assistant. What can I help you with today?" },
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
    <div className={`gw-chat ${open ? "is-open" : ""}`}>
      {open && (
        <div className="gw-chat-panel" role="dialog" aria-label="GLOSSWORKS assistant">
          <div className="gw-chat-head">
            <b>GLOSSWORKS assistant</b>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              &times;
            </button>
          </div>
          <div className="gw-chat-body">
            {msgs.map((m, i) => (
              <div key={i} className={`gw-msg gw-msg-${m.from}`}>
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
          <div className="gw-chat-chips">
            {CHIPS.map((c) => (
              <button key={c} type="button" onClick={() => ask(c)}>
                {c}
              </button>
            ))}
          </div>
          <form className="gw-chat-form" onSubmit={submit}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about price, ceramic, areas..." />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button type="button" className="gw-chat-fab" onClick={() => setOpen((o) => !o)} aria-label="Chat with GLOSSWORKS">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <path d="M4 4h16v12H8l-4 4V4z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
