"use client";

import { useEffect, useRef, useState } from "react";
import { faq } from "@/components/veridane/data";

type Msg = { from: "bot" | "me"; text: string };

/* A scripted admissions assistant. No server, no API: the answers are written into the page.
   The live version of this widget answers any question. */
export function Assistant() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hello, I am the Veridane admissions assistant. Pick a question below." },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, busy, open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function ask(i: number) {
    if (busy) return;
    const item = faq[i];
    setMsgs((m) => [...m, { from: "me", text: item.q }]);
    setBusy(true);
    timer.current = window.setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: item.a }]);
      setBusy(false);
    }, 750);
  }

  return (
    <div className="vd-chat">
      {open && (
        <div className="vd-chat-panel" role="dialog" aria-label="Admissions assistant">
          <div className="vd-chat-head">
            <div>
              <b>Ask Veridane</b>
              <span>Admissions assistant (demo)</span>
            </div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>
              &times;
            </button>
          </div>
          <div className="vd-chat-body">
            {msgs.map((m, i) => (
              <p key={i} className={`vd-msg vd-msg-${m.from}`}>
                {m.text}
              </p>
            ))}
            {busy && (
              <p className="vd-msg vd-msg-bot vd-typing" aria-label="Typing">
                <i />
                <i />
                <i />
              </p>
            )}
            <div ref={endRef} />
          </div>
          <div className="vd-chat-chips">
            {faq.map((f, i) => (
              <button key={f.q} type="button" onClick={() => ask(i)} disabled={busy}>
                {f.q}
              </button>
            ))}
          </div>
          <p className="vd-chat-foot">Demo assistant with preset answers. The live version answers any question.</p>
        </div>
      )}
      <button type="button" className="vd-chat-fab" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        <span>{open ? "Close" : "Ask Veridane"}</span>
      </button>
    </div>
  );
}
