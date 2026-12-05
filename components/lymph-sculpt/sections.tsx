import { Btn, Draw, Pic, Rv, Seal } from "./ui";
import { BodyMap } from "./bodymap";
import { BookForm } from "./book";
import { brand, faqs, lessons, principles, sessions, sheet, steps } from "./data";

export function Hero() {
  return (
    <section className="ls-hero" data-bg="#fbf3ea">
      <span className="ls-blob b1" aria-hidden />
      <span className="ls-blob b2" aria-hidden />
      <div className="ls-wrap ls-hero-top">
        <div>
          <p className="ls-kick">Brazilian lymphatic specialist and maderotherapy</p>
          <h1>
            <span className="w"><span>Drain.</span></span>{" "}
            <span className="w s"><span><em className="scr">Sculpt</em></span></span>{" "}
            <span className="w"><span>Glow.</span></span>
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
      <div className="ls-wrap">
        <div className="ls-hero-frame">
          <div className="ls-hero-img">
            <Pic src="/images/lymph-sculpt/hero.jpg" alt="A woman relaxing during a candlelit lymphatic massage" pos="60% 50%" priority />
          </div>
          <Seal />
          <ul className="ls-chips">
            <li>Studio sessions</li>
            <li>Live online classes</li>
            <li>At-home tutorials</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section id="method" className="ls-sec" data-bg="#f8e1d5">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick">The method</p>
          <h2 className="ls-big">
            Your lymphatic system has no pump of its own. <em>It relies on movement,</em> and on skilled hands.
          </h2>
        </Rv>
        <div className="ls-trio">
          {principles.map((p, i) => (
            <Rv key={p.t} d={i * 120} className="ls-card-plain">
              <span className="ls-num">0{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </Rv>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MapSection() {
  return (
    <section id="map" className="ls-sec" data-bg="#e1ebd7">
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
    <section id="sessions" className="ls-sec" data-bg="#fbe7d0">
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
    <section id="ritual" className="ls-sec" data-bg="#f6dccf">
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
    <section id="learn" className="ls-sec" data-bg="#d6e9dd">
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
    <section className="ls-sec tight" data-bg="#fbf0e2">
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
    <section id="faq" className="ls-sec" data-bg="#f8e1d5">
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
    <section id="book" className="ls-sec last" data-bg="#f3c9b3">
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
