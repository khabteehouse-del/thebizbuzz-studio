"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

type Item = { id: string; question: string; answer: string };

/*
  Tap-only FAQ. Every question is a chip, tapping one shows it as the
  visitor's message and the answer as a reply from BizBuzz. Nothing is typed,
  so nothing can be off topic. All answers stay in the page HTML (just hidden)
  so search engines still read them.
*/
export function FaqChat({ items, whatsappHref }: { items: Item[]; whatsappHref: string }) {
  const [active, setActive] = useState(items[0]?.id);

  return (
    <div>
      <div role="tablist" aria-label="Frequently asked questions" className="flex flex-wrap gap-2.5">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`faq-tab-${item.id}`}
              aria-selected={on}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setActive(item.id)}
              className={`rounded-full border px-4 py-2.5 text-left text-[0.8125rem] leading-snug transition-colors duration-300 md:text-sm ${
                on
                  ? "border-accent-soft/60 bg-accent-soft/15 text-accent-soft"
                  : "border-line text-paper/70 hover:border-accent-soft/40 hover:text-paper"
              }`}
            >
              {item.question}
            </button>
          );
        })}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#4ade80]/50 px-4 py-2.5 text-[0.8125rem] text-[#4ade80] transition-colors duration-300 hover:bg-[#4ade80]/10 md:text-sm"
        >
          <MessageCircle size={15} strokeWidth={1.8} aria-hidden="true" />
          Ask something else
        </a>
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-white/[0.025] p-5 md:p-8">
        {items.map((item) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`faq-panel-${item.id}`}
            aria-labelledby={`faq-tab-${item.id}`}
            hidden={item.id !== active}
          >
            {item.id === active ? (
              <div className="faq-chat-in">
                {/* The visitor's question */}
                <div className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-accent-soft/15 px-4 py-2.5 text-sm leading-snug text-paper md:text-base">
                    {item.question}
                  </p>
                </div>
                {/* BizBuzz replies */}
                <div className="faq-chat-reply mt-5 flex items-start gap-3">
                  <span className="relative mt-1 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-ink">
                    <Image src="/images/logo/logo.png" alt="" width={36} height={36} className="h-full w-full object-contain p-1.5" />
                    <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-paper/45">BizBuzz</p>
                    <p className="mt-1.5 max-w-2xl rounded-2xl rounded-tl-sm border border-accent-soft/15 bg-accent-soft/[0.06] px-4 py-3.5 text-sm leading-relaxed text-muted md:px-5 md:py-4 md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="sr-only">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
