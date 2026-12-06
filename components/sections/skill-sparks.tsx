"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity, Bot, Brain, Briefcase, Camera, Clapperboard, Cloud, Code, Database, Eye, FileText, Film, Globe,
  Languages, Layers, LayoutDashboard, Link, Mail, MapPin, Megaphone, MessageCircle, Mic, Palette, PenTool, Plug, Search,
  Server, Share2, Sparkles, Terminal, TrendingUp, Workflow, Zap, type LucideIcon,
} from "lucide-react";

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
export const SKILLS: [string, LucideIcon][] = [
  ["LangGraph", Workflow], ["LangChain", Link], ["RAG pipelines", Database], ["AI agents", Bot],
  ["Prompt engineering", MessageCircle], ["Voice AI", Mic], ["Computer vision", Eye], ["LLM fine-tuning", Brain],
  ["Automation", Zap], ["Content writing", FileText], ["Copywriting", PenTool], ["SEO", Search],
  ["Local SEO", MapPin], ["Technical writing", Terminal], ["Google Ads", Megaphone], ["Social media", Share2],
  ["Email marketing", Mail], ["Analytics", Activity], ["Graphic design", Palette], ["Brand identity", Sparkles],
  ["UI and UX design", LayoutDashboard], ["Motion design", Film], ["Video editing", Clapperboard],
  ["Voiceover", Mic], ["Photography", Camera], ["Illustration", PenTool], ["Next.js", Globe], ["TypeScript", Code],
  ["Python", Terminal], ["Node.js", Server], ["PostgreSQL", Database], ["Supabase", Layers],
  ["Database admin", Database], ["Cloud and DevOps", Cloud], ["APIs", Plug], ["Data analysis", Activity],
  ["Project management", Layers], ["Business analysis", Briefcase], ["Sales", TrendingUp], ["Translation", Languages],
];
export const COLORS = ["#7cf3ff", "#bcd8ff", "#d2b8ff", "#7dffc4", "#ffb3dc", "#ffe08a"];
const SIZES = [17, 19, 22, 25];

type Spark = { id: number; dx: number; dy: number; skill: number; x: number; y: number; size: number; color: string; delay: number };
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
    const live: { id: number; box: Box; skill: number }[] = [];
    /* A shuffled bag: every skill shows once before any comes back, and never the same
       skill or the same icon twice on screen together. */
    let bag: number[] = [];
    const shuffle = () => {
      const a = SKILLS.map((_, i) => i);
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    const draw = (): number | null => {
      for (let tries = 0; tries < SKILLS.length * 2; tries++) {
        if (!bag.length) bag = shuffle();
        const i = bag.pop() as number;
        if (live.some((l) => l.skill === i || SKILLS[l.skill][1] === SKILLS[i][1])) {
          bag.unshift(i);
          continue;
        }
        return i;
      }
      return null;
    };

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
      const skill = draw();
      if (skill === null) return null;
      const size = SIZES[Math.floor(Math.random() * SIZES.length)];
      /* Room for the icon (a bit larger than the text) plus the words. */
      /* Each skill drifts a little while it lives: keep room for the whole path. */
      const dx = Math.round((Math.random() - 0.5) * 72);
      const dy = Math.round((Math.random() - 0.5) * 40);
      const w = SKILLS[skill][0].length * size * 0.58 + size * 1.7 + 10 + Math.abs(dx);
      const h = size * 1.8 + Math.abs(dy);
      const spot = freeSpot(w, h, near);
      if (!spot) return null;
      const sid = ++id;
      const box = { l: spot.x, t: spot.y, r: spot.x + w, b: spot.y + h };
      live.push({ id: sid, box, skill });
      setSparks((s) => [...s, { id: sid, dx, dy, skill, x: spot.x + Math.max(0, -dx), y: spot.y + Math.max(0, -dy), size, color, delay }]);
      timers.push(
        window.setTimeout(() => {
          setSparks((s) => s.filter((p) => p.id !== sid));
          const i = live.findIndex((p) => p.id === sid);
          if (i >= 0) live.splice(i, 1);
        }, delay + 4300),
      );
      return spot;
    };

    const beat = () => {
      /* On a phone the card is too narrow to float words around the text: the skill band takes over there. */
      if (card.clientWidth < 520) return;
      if (live.length >= 3) return;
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
          className="bb-skill-spark absolute inline-flex items-center gap-2 whitespace-nowrap font-display font-medium tracking-[-0.01em]"
          style={{
            left: s.x,
            top: s.y,
            fontSize: s.size,
            color: s.color,
            animationDelay: `${s.delay}ms`,
            ["--glow" as string]: s.color,
            ["--dx" as string]: `${s.dx}px`,
            ["--dy" as string]: `${s.dy}px`,
          }}
        >
          {(() => {
            const [name, Icon] = SKILLS[s.skill];
            return (
              <>
                <Icon size={Math.round(s.size * 1.7)} strokeWidth={1.5} aria-hidden="true" />
                {name}
              </>
            );
          })()}
        </span>
      ))}
    </div>
  );
}
