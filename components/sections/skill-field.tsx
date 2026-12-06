"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/shared/reveal";

/*
  Fills the empty cell beside the last specialist in "Working with us".
  A field of skills our specialists and standby network cover. Everything sits
  dim and quiet; every second or so one or two skills wake up, glow, and sink
  back. Only runs while the tile is on screen, and stays still for visitors
  who ask for less motion.
*/
const SKILLS = [
  "LangGraph", "Content writing", "Next.js", "SEO", "LangChain", "Graphic design",
  "Database administration", "RAG pipelines", "Copywriting", "Python", "Brand identity",
  "AI agents", "Technical writing", "PostgreSQL", "UI and UX design", "Prompt engineering",
  "Google Ads", "TypeScript", "Voice AI", "Social media", "Computer vision", "Video editing",
  "Cloud and DevOps", "Email marketing", "Data analysis", "Motion design", "Supabase",
  "LLM fine-tuning", "Local SEO", "Project management", "Voiceover", "Node.js", "Photography",
  "Business analysis", "Automation", "Analytics", "Sales", "Translation", "APIs", "Illustration",
];

/* Fixed sizes so the server and the browser draw the same field. */
const SIZES = ["text-[0.72rem]", "text-[0.8rem]", "text-[0.9rem]", "text-[1rem]", "text-[1.12rem]"];
const sizeOf = (i: number) => SIZES[(i * 7 + (i % 3)) % SIZES.length];

export function SkillField({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<number[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    let tick: number | undefined;

    const flash = () => {
      const count = Math.random() < 0.35 ? 2 : 1;
      const picks: number[] = [];
      for (let i = 0; i < count; i++) picks.push(Math.floor(Math.random() * SKILLS.length));
      setLit((l) => [...l.filter((x) => !picks.includes(x)), ...picks]);
      timers.push(window.setTimeout(() => setLit((l) => l.filter((x) => !picks.includes(x))), 2400));
    };
    const start = () => {
      if (tick) return;
      flash();
      tick = window.setInterval(flash, 1100);
    };
    const stop = () => {
      if (tick) window.clearInterval(tick);
      tick = undefined;
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <Reveal delay={index * 0.06} className="hidden h-full md:block">
      <div
        ref={ref}
        className="relative flex h-full min-h-[16rem] flex-col overflow-hidden rounded-sm border border-dashed border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(124,196,255,0.07),transparent_70%)] p-6"
      >
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-paper/35">Skills on call</p>
        <ul
          aria-label="Skills our specialists and standby network cover"
          className="flex flex-1 flex-wrap content-center items-center justify-center gap-x-5 gap-y-3 py-4 [-webkit-mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]"
        >
          {SKILLS.map((skill, i) => (
            <li
              key={skill}
              className={`inline-block font-display font-medium tracking-[-0.01em] transition-[color,text-shadow,transform] duration-[1400ms] ease-out ${sizeOf(i)} ${
                lit.includes(i)
                  ? "scale-[1.08] text-[#a9dcff] [text-shadow:0_0_16px_rgba(124,196,255,0.9)]"
                  : "text-paper/25"
              }`}
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
