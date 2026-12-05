import type { CSSProperties } from "react";
import { Btn, Draw, Pic, Rv } from "./ui";
import { BodyMap } from "./bodymap";
import { BookForm } from "./book";
import { brand, faqs, lessons, principles, sessions, sheet, steps } from "./data";

/* Slow gold dust rising through the hero: left %, size, seconds, delay, sideways drift. */
const dust: [number, number, number, number, number][] = [
  [6, 5, 16, 0, 30], [14, 3, 20, 4, -24], [22, 6, 18, 9, 26], [31, 4, 22, 2, -30], [39, 3, 17, 11, 20],
  [47, 5, 21, 6, -22], [55, 4, 19, 13, 34], [63, 6, 23, 1, -28], [70, 3, 16, 8, 24], [77, 5, 20, 15, -26],
  [84, 4, 18, 5, 30], [91, 6, 22, 10, -20], [27, 3, 24, 17, 22], [58, 4, 25, 3, -34], [95, 3, 19, 12, 18],
]

export function Hero() {
  return (
    <>
      <section className="ls-hero" data-bg="#4d0b16">
        <div className="ls-hero-img">
          <div className="ls-cam">
            <Pic src="/images/lymph-sculpt/hero.jpg" alt="A woman relaxing during a candlelit lymphatic massage" pos="55% 40%" priority />
            <span className="ls-glow g1" aria-hidden />
            <span className="ls-glow g2" aria-hidden />
            <span className="ls-glow g3" aria-hidden />
            <span className="ls-glow g4" aria-hidden />
          </div>
        </div>
        <div className="ls-hero-wash" aria-hidden />
        <div className="ls-dust" aria-hidden>
          {dust.map((d, i) => (
            <i key={i} style={{ "--x": `${d[0]}%`, "--s": `${d[1]}px`, "--t": `${d[2]}s`, "--d": `${d[3]}s`, "--dx": `${d[4]}px` } as CSSProperties} />
          ))}
        </div>
        <div className="ls-wrap ls-hero-copy">
          <div>
            <p className="ls-kick">Brazilian lymphatic drainage and maderotherapy</p>
            <h1>
              <span className="w"><span>Drain.</span></span>{" "}
              <span className="w"><span>Sculpt.</span></span>{" "}
              <span className="w"><span><em className="scr">Glow.</em></span></span>
            </h1>
          </div>
          <div className="ls-hero-side">
            <p className="ls-lead">
              Slow, skilled hands that move fluid, soften puffiness and shape your natural curves. In the studio, or
              online from home.
            </p>
            <div className="ls-actions">
              <Btn label="Book a session" href="#book" />
              <Draw label="Explore the body map" href="#map" />
            </div>
          </div>
        </div>
      </section>
      <div className="ls-strip" data-bg="#4d0b16" aria-label="Sessions">
        <div className="ls-track">
          {[0, 1].map((k) => (
            <div className="ls-half" key={k} aria-hidden={k === 1 ? true : undefined}>
              {[...sessions, ...sessions].map((x, j) => (
                <a key={`${x.id}-${j}`} href="#sessions" tabIndex={k === 1 || j >= sessions.length ? -1 : undefined} aria-hidden={j >= sessions.length ? true : undefined}>
                  <small><b>{x.mins}</b>min</small>
                  <span>{x.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* Fine gold lymph-flow lines for the side margins of The method on wide screens. */
function Flow({ side }: { side: "l" | "r" }) {
  return (
    <div className={`ls-flow ${side}`} aria-hidden>
      <svg viewBox="0 0 200 2200" preserveAspectRatio="none" fill="none">
        <path className="main" d="M150 0 C60 200 190 380 110 600 S40 1000 130 1200 S190 1700 90 2200" />
        <path className="main alt" d="M120 0 C30 220 160 420 80 640 S20 1040 100 1240 S160 1740 60 2200" />
        <path d="M110 600 C80 560 60 560 34 520" />
        <path d="M110 600 C140 640 160 640 182 690" />
        <path d="M130 1200 C100 1150 80 1150 52 1100" />
        <path d="M130 1200 C160 1250 176 1250 192 1310" />
        <path d="M90 1960 C120 1900 150 1890 184 1850" />
        <circle cx="110" cy="600" r="3.2" />
        <circle cx="34" cy="520" r="2" />
        <circle cx="182" cy="690" r="2" />
        <circle cx="130" cy="1200" r="3.2" />
        <circle cx="52" cy="1100" r="2" />
        <circle cx="192" cy="1310" r="2" />
        <circle cx="184" cy="1850" r="2" />
      </svg>
    </div>
  );
}

export function Method() {
  return (
    <section id="method" className="ls-sec lite" data-bg="#f7dfe0">
      <Flow side="l" />
      <Flow side="r" />
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick">The method</p>
          <h2 className="ls-big">
            Your lymphatic system has no pump of its own. <em>It relies on movement,</em> and on skilled hands.
          </h2>
        </Rv>
        <ol className="ls-chap">
          {principles.map((p, i) => (
            <li key={p.t} className={`ls-ch${i % 2 ? " flip" : ""}`}>
              <Rv kind="bloom" className="ls-ch-img">
                <Pic src={`/images/lymph-sculpt/p${[2, 5, 1][i]}.jpg`} alt="" />
              </Rv>
              <Rv d={140} className="ls-ch-txt">
                <span className="ls-ch-n" aria-hidden>0{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </Rv>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function MapSection() {
  return (
    <section id="map" className="ls-sec" data-bg="#5a0f1d">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick">Body map</p>
          <h2 className="ls-big">
            Tap a point. See <em className="scr">exactly</em> where we work.
          </h2>
        </Rv>
        <BodyMap />
      </div>
    </section>
  );
}

export function Sessions() {
  return (
    <section id="sessions" className="ls-sec" data-bg="#3f0912">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick">Sessions</p>
          <h2 className="ls-big">
            Four ways to <em className="scr">begin</em>
          </h2>
        </Rv>
        <div className="ls-sessions">
          {sessions.map((s, i) => (
            <Rv key={s.id} d={(i % 2) * 120} className="ls-ses">
              <div className="ls-ses-img">
                <Pic src={sheet(s.pic)} alt={s.name} pos="50% 40%" />
              </div>
              <div className="ls-ses-body">
                <div className="ls-ses-top">
                  <h3>{s.name}</h3>
                  <p className="ls-price">
                    <b>${s.price}</b>
                    <span>{s.mins} min</span>
                  </p>
                </div>
                <p>{s.line}</p>
                <ul>
                  {s.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <Draw label="Request this session" href="#book" />
              </div>
            </Rv>
          ))}
        </div>
        <p className="ls-note">Sample prices for this preview. Final session lengths and prices are set by the studio.</p>
      </div>
    </section>
  );
}

export function Ritual() {
  return (
    <section id="ritual" className="ls-sec" data-bg="#4d0b16">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick">Your visit</p>
          <h2 className="ls-big">
            Four soft <em className="scr">steps</em>
          </h2>
        </Rv>
        <ol className="ls-stack">
          {steps.map((s, i) => (
            <li key={s.t} className="ls-step" style={{ "--i": i } as React.CSSProperties}>
              <span className="ls-step-n">0{i + 1}</span>
              <div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <p className="ls-tip">{s.tip}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Learn() {
  return (
    <section id="learn" className="ls-sec lite" data-bg="#f3d3d5">
      <div className="ls-wrap ls-learn">
        <Rv className="ls-learn-copy">
          <p className="ls-kick">Learn at home</p>
          <h2 className="ls-big">
            Take the <em className="scr">routine</em> home with you.
          </h2>
          <p className="ls-lead">
            Short, easy tutorials and personal online classes, so the work continues between visits. A few calm
            minutes each night is all it takes.
          </p>
          <div className="ls-actions">
            <Btn label="Book an online class" href="#book" />
            <Draw label="Shop my picks" href={brand.shop} />
          </div>
        </Rv>
        <ul className="ls-lessons">
          {lessons.map((l, i) => (
            <Rv key={l.t} d={i * 90}>
              <li>
                <span className="ls-play" aria-hidden>
                  <svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5Z" fill="currentColor" /></svg>
                </span>
                <span className="ls-lesson-t">{l.t}</span>
                <span className="ls-lesson-m">{l.part} / {l.area}</span>
              </li>
            </Rv>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="ls-sec tight" data-bg="#2e060d">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick">The feeling</p>
          <h2 className="ls-big">
            Soft light. Slow hands. <em className="scr">Lighter you</em>
          </h2>
        </Rv>
        <div className="ls-gal">
          {Array.from({ length: 9 }, (_, k) => (
            <div key={k} className="ls-gtile" data-par={[-0.07, 0.06, -0.11][k % 3]}>
              <Rv kind="bloom" d={(k % 3) * 90}>
                <Pic src={sheet(k + 1)} alt="" pos="50% 40%" />
              </Rv>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="ls-sec lite" data-bg="#f7dfe0">
      <div className="ls-wrap ls-faq">
        <Rv>
          <p className="ls-kick">Questions</p>
          <h2 className="ls-big">
            Good to <em className="scr">know</em>
          </h2>
        </Rv>
        <div className="ls-faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Book() {
  return (
    <section id="book" className="ls-sec last" data-bg="#6a1220">
      <div className="ls-wrap ls-book">
        <Rv className="ls-book-copy">
          <p className="ls-kick">Book</p>
          <h2 className="ls-big">
            Ready to feel <em className="scr">lighter?</em>
          </h2>
          <p className="ls-lead">
            Tell us what you would like and when. We reply personally, usually within a day.
          </p>
          <p className="ls-place">{brand.place}</p>
          <a className="ls-mail" href={`mailto:${brand.email}`}>{brand.email}</a>
        </Rv>
        <Rv d={120}>
          <BookForm />
        </Rv>
      </div>
    </section>
  );
}

export function Foot() {
  return (
    <footer className="ls-foot">
      <div className="ls-wrap">
        <p>
          <b>{brand.name}</b> offers wellness massage and education. It is not medical advice. If you have unexplained
          swelling, an active infection, a medical condition or have recently had surgery, please consult a healthcare
          professional first.
        </p>
        <p className="ls-credit">
          Private website preview designed by <a href="https://thebizbuzz.studio">BizBuzz</a>.
        </p>
      </div>
    </footer>
  );
}
