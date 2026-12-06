"use client";

import { useEffect, useRef, useState } from "react";

/*
  Skills that light up inside the "Join our specialist network" card, behind
  the content. Nothing sits there while idle. Every so often a skill appears
  in a free spot, sharpens out of a soft blur with a neon glow, holds, then
  melts away. Sometimes three arrive one after another in the same corner.
  Spots are measured against the heading, the message box, the picture and the
  button (anything marked data-sf-avoid), so a skill never lands on the text.
  Runs only while the card is on screen, and not at all for visitors who ask
  for less motion.
*/
const SKILLS = [
  "LangGraph", "LangChain", "RAG pipelines", "AI agents", "Prompt engineering", "Voice AI",
  "Computer vision", "LLM fine-tuning", "Automation", "Content writing", "Copywriting", "SEO",
  "Local SEO", "Technical writing", "Google Ads", "Social media", "Email marketing", "Analytics",
  "Graphic design", "Brand identity", "UI and UX design", "Motion design", "Video editing",
  "Voiceover", "Photography", "Illustration", "Next.js", "TypeScript", "Python", "Node.js",
  "PostgreSQL", "Supabase", "Database administration", "Cloud and DevOps", "APIs", "Data analysis",
  "Project management", "Business analysis", "Sales", "Translation",
];
const COLORS = ["#7cf3ff", "#9ad0ff", "#b9a4ff", "#7dffc4"];
const SIZES = [13, 14, 16, 18];

type Spark = { id: number; skill: string; x: number; y: number; size: number; color: string; delay: number };
type Box = { l: number; t: number; r: number; b: number };

const hit = (a: Box, b: Box) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;

export function SkillSparks() {
  const layer = useRef<HTMLDivElement>(null);
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    const el = layer.current;
    const card = el?.parentElement;
    if (!el || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let id = 0;
    let tick: number | undefined;
    const timers: number[] = [];
    const live: { id: number; box: Box }[] = [];

    const freeSpot = (w: number, h: number, near?: { x: number; y: number }): { x: number; y: number } | null => {
      const cr = card.getBoundingClientRect();
      const avoid: Box[] = Array.from(card.querySelectorAll("[data-sf-avoid]")).map((n) => {
        const r = n.getBoundingClientRect();
        return { l: r.left - cr.left - 12, t: r.top - cr.top - 8, r: r.right - cr.left + 12, b: r.bottom - cr.top + 8 };
      });
      for (let i = 0; i < 28; i++) {
        const x = near ? near.x + (Math.random() - 0.5) * 170 : 12 + Math.random() * (cr.width - w - 24);
        const y = near ? near.y + (Math.random() - 0.5) * 110 : 10 + Math.random() * (cr.height - h - 20);
        if (x < 8 || y < 8 || x + w > cr.width - 8 || y + h > cr.height - 8) continue;
        const box = { l: x, t: y, r: x + w, b: y + h };
        if (avoid.some((a) => hit(a, box)) || live.some((s) => hit(s.box, { l: box.l - 10, t: box.t - 8, r: box.r + 10, b: box.b + 8 }))) continue;
        return { x, y };
      }
      return null;
    };

    const add = (color: string, delay: number, near?: { x: number; y: number }) => {
      const skill = SKILLS[Math.floor(Math.random() * SKILLS.length)];
      const size = SIZES[Math.floor(Math.random() * SIZES.length)];
      const w = skill.length * size * 0.58;
      const h = size * 1.5;
      const spot = freeSpot(w, h, near);
      if (!spot) return null;
      const sid = ++id;
      const box = { l: spot.x, t: spot.y, r: spot.x + w, b: spot.y + h };
      live.push({ id: sid, box });
      setSparks((s) => [...s, { id: sid, skill, x: spot.x, y: spot.y, size, color, delay }]);
      timers.push(
        window.setTimeout(() => {
          setSparks((s) => s.filter((p) => p.id !== sid));
          const i = live.findIndex((p) => p.id === sid);
          if (i >= 0) live.splice(i, 1);
        }, delay + 3300),
      );
      return spot;
    };

    const beat = () => {
      if (live.length >= 4) return;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const first = add(color, 0);
      /* Now and then, two more follow in the same corner, one after another. */
      if (first && Math.random() < 0.3) {
        add(color, 520, first);
        if (Math.random() < 0.6) add(color, 1040, first);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !tick) {
        beat();
        tick = window.setInterval(beat, 1300);
      } else if (!entry.isIntersecting && tick) {
        window.clearInterval(tick);
        tick = undefined;
      }
    });
    io.observe(card);
    return () => {
      io.disconnect();
      if (tick) window.clearInterval(tick);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-sm">
      {sparks.map((s) => (
        <span
          key={s.id}
          className="bb-skill-spark absolute whitespace-nowrap font-display font-medium tracking-[-0.01em]"
          style={{
            left: s.x,
            top: s.y,
            fontSize: s.size,
            color: s.color,
            animationDelay: `${s.delay}ms`,
            ["--glow" as string]: s.color,
          }}
        >
          {s.skill}
        </span>
      ))}
    </div>
  );
}
