"use client";

import { useEffect, useRef, useState } from "react";
import { COLORS, SKILLS } from "@/components/sections/skill-sparks";

/*
  Phone version of the skill flashes in the "Join our specialist network" card.
  A narrow card has no free space to float words around the text, so on phones
  the skills get their own lit band under the heading. Two rows: a skill slides
  in from one side out of a blur, glows with its icon in a ring, holds, then
  slides away. The next one arrives on the other row from the opposite side.
  No repeats, never two of the same icon together. Runs only while on screen,
  and not at all for visitors who ask for less motion.
*/
type Item = { id: number; skill: number; color: string; row: 0 | 1 };

export function SkillBand() {
  const box = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }

    let id = 0;
    let row: 0 | 1 = 0;
    let tick: number | undefined;
    const timers: number[] = [];
    const live: { id: number; skill: number; row: number }[] = [];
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

    const beat = () => {
      if (live.some((l) => l.row === row)) return;
      const skill = draw();
      if (skill === null) return;
      const sid = ++id;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      live.push({ id: sid, skill, row });
      setItems((s) => [...s, { id: sid, skill, color, row }]);
      row = row === 0 ? 1 : 0;
      timers.push(
        window.setTimeout(() => {
          setItems((s) => s.filter((p) => p.id !== sid));
          const i = live.findIndex((p) => p.id === sid);
          if (i >= 0) live.splice(i, 1);
        }, 3700),
      );
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !tick) {
        beat();
        tick = window.setInterval(beat, 1700);
      } else if (!entry.isIntersecting && tick) {
        window.clearInterval(tick);
        tick = undefined;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (tick) window.clearInterval(tick);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  /* Visitors who ask for less motion get three still skills instead of the show. */
  if (still) {
    return (
      <div aria-hidden="true" className="bb-spot-band relative z-10 mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-xl px-3 py-3 sm:hidden">
        {[3, 5, 11].map((i) => {
          const [name, Icon] = SKILLS[i];
          return (
            <span key={name} className="inline-flex items-center gap-1.5 font-display text-sm text-[#bcd8ff]">
              <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
              {name}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={box} aria-hidden="true" className="bb-spot-band relative z-10 mt-3 flex h-[5.5rem] flex-col justify-center gap-1 overflow-hidden rounded-xl px-3 sm:hidden">
      <span className="bb-spot-sweep" />
      {items.map((s) => {
        const [name, Icon] = SKILLS[s.skill];
        return (
          <span
            key={s.id}
            className={`bb-spot absolute inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[1.05rem] font-medium tracking-[-0.01em] ${s.row === 0 ? "left-3 top-2.5" : "right-3 bottom-2.5"}`}
            style={{ color: s.color, ["--glow" as string]: s.color, ["--dir" as string]: s.row === 0 ? "1" : "-1" }}
          >
            {s.row === 1 && name}
            <span className="bb-spot-chip inline-flex h-9 w-9 items-center justify-center rounded-full">
              <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
            </span>
            {s.row === 0 && name}
          </span>
        );
      })}
    </div>
  );
}
