import { Btn, Draw, Pic, Rv, Wave } from "./ui";
import { BodyMap } from "./bodymap";
import { BookForm } from "./book";
import { brand, faqs, lessons, principles, sessions, sheet, steps } from "./data";

export function Hero() {
  return (
    <section className="ls-hero">
      <div className="ls-hero-media">
        <Pic src="/images/lymph-sculpt/hero.jpg" alt="Three women relaxing in a candlelit spa" pos="70% 40%" priority />
      </div>
      <div className="ls-wrap ls-hero-copy">
        <p className="ls-kick">Brazilian lymphatic specialist and maderotherapy</p>
        <h1>
          Drain. <em className="fill">Sculpt.</em> Glow.
        </h1>
        <p className="ls-lead">
          Slow, skilled hands that move fluid, soften puffiness and shape your natural curves. In the studio, or
          online from home.
        </p>
        <div className="ls-actions">
          <Btn label="Book a session" href="#book" />
          <Draw label="Explore the body map" href="#map" />
        </div>
        <ul className="ls-chips">
          <li>Studio sessions</li>
          <li>Live online classes</li>
          <li>At-home tutorials</li>
        </ul>
      </div>
      <Wave color="#f3efe9" />
    </section>
  );
}

export function Method() {
  return (
    <section id="method" className="ls-sec pearl">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick dark">The method</p>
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
      <Wave color="#0b2236" />
    </section>
  );
}

export function MapSection() {
  return (
    <section id="map" className="ls-sec deep">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick">Body map</p>
          <h2 className="ls-big light">
            Tap a point. <em>See exactly</em> where we work.
          </h2>
        </Rv>
        <BodyMap />
      </div>
      <Wave color="#e8e0d4" />
    </section>
  );
}

export function Sessions() {
  return (
    <section id="sessions" className="ls-sec sand">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick dark">Sessions</p>
          <h2 className="ls-big">
            Four ways to <em>begin.</em>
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
      <Wave color="#f3efe9" />
    </section>
  );
}

export function Ritual() {
  return (
    <section id="ritual" className="ls-sec pearl">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick dark">Your visit</p>
          <h2 className="ls-big">
            Four quiet <em>tides.</em>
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
      <Wave color="#06121d" />
    </section>
  );
}

export function Learn() {
  return (
    <section id="learn" className="ls-sec ink">
      <div className="ls-wrap ls-learn">
        <Rv className="ls-learn-copy">
          <p className="ls-kick">Learn at home</p>
          <h2 className="ls-big light">
            Take the <em>routine</em> home with you.
          </h2>
          <p className="ls-lead">
            Short, easy tutorials and personal online classes, so the work continues between visits. A few calm
            minutes each night is all it takes.
          </p>
          <div className="ls-actions">
            <Btn label="Book an online class" href="#book" variant="light" />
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
      <Wave color="#f3efe9" />
    </section>
  );
}

export function Gallery() {
  return (
    <section className="ls-sec pearl tight">
      <div className="ls-wrap">
        <Rv>
          <p className="ls-kick dark">The feeling</p>
          <h2 className="ls-big">
            Soft light. Slow hands. <em>Lighter you.</em>
          </h2>
        </Rv>
        <div className="ls-gal">
          {Array.from({ length: 9 }, (_, k) => (
            <Rv key={k} kind="drain" d={(k % 3) * 110}>
              <Pic src={sheet(k + 1)} alt="" pos="50% 40%" />
            </Rv>
          ))}
        </div>
      </div>
      <Wave color="#e8e0d4" />
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="ls-sec sand">
      <div className="ls-wrap ls-faq">
        <Rv>
          <p className="ls-kick dark">Questions</p>
          <h2 className="ls-big">
            Good to <em>know.</em>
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
      <Wave color="#06121d" />
    </section>
  );
}

export function Book() {
  return (
    <section id="book" className="ls-sec ink last">
      <div className="ls-wrap ls-book">
        <Rv className="ls-book-copy">
          <p className="ls-kick">Book</p>
          <h2 className="ls-big light">
            Ready to feel <em>lighter?</em>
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
