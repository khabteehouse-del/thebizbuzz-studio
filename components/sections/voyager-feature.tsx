"use client";

import Image from "next/image";
import { Anton } from "next/font/google";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { Reveal } from "@/components/shared/reveal";

/*
  Voyager is our own lead-finding product (live at its own address).
  This section shows a copy of its sign-in screen so a visitor sees the real thing:
  the drifting camera, the rover's flashing lights, the rising dust and the wordmark streak.
  It is a picture of the screen, not the app. There are no links, and the form does nothing.
  Styles: .vy-* in app/globals.css.
*/
const anton = Anton({ subsets: ["latin"], weight: "400", display: "swap" });
const CYAN = "#22e0ff";

/* Slow cyan dust: left %, size px, seconds, delay, sideways drift px. Same set as the live screen. */
export const DUST: [number, number, number, number, number][] = [
  [6, 4, 16, 0, 26], [14, 3, 20, 4, -22], [22, 5, 18, 9, 24], [31, 3, 22, 2, -28], [39, 3, 17, 11, 18],
  [47, 4, 21, 6, -20], [55, 3, 19, 13, 30], [63, 5, 23, 1, -26], [70, 3, 16, 8, 22], [77, 4, 20, 15, -24],
  [84, 3, 18, 5, 28], [91, 5, 22, 10, -18], [27, 3, 24, 17, 20], [58, 4, 25, 3, -30], [95, 3, 19, 12, 16],
];

const points = [
  "Ranked lead pipeline",
  "Map view",
  "Website checker",
  "Campaign tracking",
  "Browser dialer",
];

export function VoyagerFeature() {
  const [email, setEmail] = useState("");
  const [ready, setReady] = useState(false);
  const heroImg = useRef<HTMLImageElement>(null);

  /* The lights only start once the rover picture is actually on screen. */
  useEffect(() => {
    if (heroImg.current?.complete && heroImg.current.naturalWidth > 0) setReady(true);
  }, []);

  /* The copy of the sign-in form does nothing. */
  const idle = (e: FormEvent) => e.preventDefault();

  return (
    <section id="voyager" data-motion="on" className="relative z-10 overflow-hidden bg-ink py-16 md:py-28">
      <div className="shell">
        <Reveal always>
          <p className="section-label">Our own product</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Image
              src="/images/voyager/logo.png"
              alt="BizBuzz Voyager"
              width={700}
              height={186}
              sizes="224px"
              className="h-auto w-44 md:w-56"
            />
            <span
              className="rounded-full border px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.14em]"
              style={{ color: CYAN, borderColor: `${CYAN}66` }}
            >
              Live
            </span>
          </div>
          <h2 className="mt-8 max-w-2xl font-display text-2xl font-medium leading-[1.12] tracking-[-0.03em] text-paper sm:text-3xl md:text-5xl">
            Chart the journey to your next customer
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/70">
            Voyager is the lead finder we built for our own outreach. It finds local
            businesses, ranks them by how provable their problem is, and lines up the
            call, all from one screen.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {points.map((p) => (
              <li
                key={p}
                className="rounded-full border px-3.5 py-1.5 text-[0.75rem] font-medium uppercase tracking-[0.12em] text-paper/80"
                style={{ borderColor: `${CYAN}40`, backgroundColor: "rgba(34,224,255,0.05)" }}
              >
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal always delay={120}>
          <div className="mt-12 md:mt-16">
            <div className="vy-hero" role="group" aria-label="Voyager sign-in screen, shown as a preview">
              <div className="vy-art" aria-hidden="true">
                <div className={`vy-cam${ready ? " ready" : ""}`}>
                  <div className={`vy-stage${ready ? " ready" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      ref={heroImg}
                      className="vy-img"
                      src="/images/voyager/hero.jpg"
                      alt=""
                      onLoad={() => setReady(true)}
                    />
                    <i className="vy-light l1" />
                    <i className="vy-light l2" />
                    <i className="vy-light l3" />
                  </div>
                </div>
                <div className={`vy-dust${ready ? " ready" : ""}`}>
                  {DUST.map((d, i) => (
                    <i
                      key={i}
                      style={{ "--x": `${d[0]}%`, "--s": `${d[1]}px`, "--t": `${d[2]}s`, "--d": `${d[3]}s`, "--dx": `${d[4]}px` } as CSSProperties}
                    />
                  ))}
                </div>
              </div>
              <div className="vy-logo" aria-hidden="true">
                <Image src="/images/voyager/logo.png" alt="" width={700} height={186} sizes="(min-width: 900px) 40vw, 62vw" />
                <i className="vy-streak" />
              </div>
              <div className={`vy-title ${anton.className}`} aria-hidden="true">
                <small>BizBuzz Voyager</small>
                Chart the journey to your next customer.
              </div>
              <div className="vy-card">
                <Image src="/images/logo/logo.png" alt="BizBuzz" width={127} height={34} />
                <div className="vy-name">Sign in to Voyager</div>
                <form onSubmit={idle}>
                  <p className="vy-mut">
                    Enter your work email. We will email you a one-time code. No password needed.
                  </p>
                  <input
                    type="email"
                    autoComplete="off"
                    placeholder="you@example.com"
                    aria-label="Email, preview only"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="vy-input"
                  />
                  <button type="button" tabIndex={-1} className={`vy-btn ${anton.className}`}>
                    Send code
                  </button>
                </form>
              </div>
              <aside className="vy-info" aria-label="About Voyager">
                <span className="vy-info-tag">Featured product</span>
                <h3 className={`vy-info-name ${anton.className}`}>BizBuzz Voyager</h3>
                <p>One window for the whole lead job: find the business, see it on the map, and call it, without switching tools.</p>
                <ul>
                  <li>Lead generation, maps and the calling dialer in a single app</li>
                  <li>Dialer with different modes, built around how we work</li>
                  <li>Highly customized and built in-house by BizBuzz, so you will not find it anywhere else</li>
                </ul>
              </aside>
            </div>
            <p className="mt-4 text-center text-[0.8125rem] text-paper/50">
              A copy of the live sign-in screen. Sign-in is switched off on this page.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
