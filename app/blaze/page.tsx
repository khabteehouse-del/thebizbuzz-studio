import { BzHero } from "@/components/blaze/hero";
import { BzCompare } from "@/components/blaze/compare";
import { BzEstimator } from "@/components/blaze/estimator";
import { BzQuoteForm } from "@/components/blaze/quote-form";
import { PHONE, TEL, areas, crew, numbers, reviews, services, steps } from "@/components/blaze/data";

export default function BlazePage() {
  return (
    <>
      <BzHero />

      {/* Numbers band */}
      <section className="bz-numbers">
        <div className="bz-wrap bz-numbers-grid">
          {numbers.map((n, i) => (
            <div key={n.l} className="bz-reveal" style={{ "--i": i } as React.CSSProperties}>
              <p className="bz-num">{n.n}</p>
              <p className="bz-num-l">{n.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bz-section bz-services" id="services">
        <div className="bz-wrap bz-services-grid">
          <div className="bz-services-side">
            <p className="bz-tag bz-reveal">01 / What we blast</p>
            <h2 className="bz-title bz-reveal">
              If it is dirty, <em>we hit it.</em>
            </h2>
            <p className="bz-body bz-reveal">
              Six services, one crew, one honest price. Every surface is tested first, then washed with the right pressure so nothing gets damaged.
            </p>
            <div className="bz-skewframe bz-reveal" aria-hidden>
              <div />
            </div>
          </div>
          <ul className="bz-svc-list">
            {services.map((s, i) => (
              <li key={s.n} className="bz-svc bz-reveal" style={{ "--i": i } as React.CSSProperties}>
                <span className="bz-svc-n">{s.n}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </div>
                <span className="bz-svc-from">{s.from}</span>
                <a href="#quote" className="bz-svc-go" aria-label={`Quote for ${s.name}`}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof: zoomed slider */}
      <section className="bz-section bz-proof" id="proof">
        <div className="bz-wrap">
          <p className="bz-tag bz-reveal">02 / Proof</p>
          <h2 className="bz-title bz-reveal">
            Zoom in. <em>Slide the line.</em>
          </h2>
          <p className="bz-body bz-reveal">
            Same spot, same light. Drag the bolt across the oil stain and the algae and see what one wash does.
          </p>
          <div className="bz-reveal">
            <BzCompare />
          </div>
        </div>
      </section>

      {/* Estimator */}
      <section className="bz-section bz-estimate" id="estimate">
        <div className="bz-wrap">
          <p className="bz-tag bz-reveal">03 / Price check</p>
          <h2 className="bz-title bz-reveal">
            Know the price <em>before you call.</em>
          </h2>
          <div className="bz-reveal">
            <BzEstimator />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bz-section bz-how">
        <div className="bz-wrap">
          <p className="bz-tag bz-reveal">04 / How it works</p>
          <h2 className="bz-title bz-reveal">
            Three steps. <em>Zero stress.</em>
          </h2>
          <ol className="bz-steps">
            {steps.map((s, i) => (
              <li key={s.n} className="bz-step bz-reveal" style={{ "--i": i } as React.CSSProperties}>
                <span className="bz-step-n" aria-hidden>
                  {s.n}
                </span>
                <div className="bz-step-body">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <span className="bz-step-badge">{s.b}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="bz-section bz-reviews" id="reviews">
        <div className="bz-wrap">
          <p className="bz-tag bz-reveal">05 / Neighbours say</p>
          <h2 className="bz-title bz-reveal">
            Clean driveways. <em>Loud reviews.</em>
          </h2>
          <div className="bz-rev-grid">
            {reviews.map((r, i) => (
              <figure key={r.name} className="bz-rev bz-reveal" style={{ "--i": i % 3 } as React.CSSProperties}>
                <div className="bz-rev-top">
                  <span className="bz-avatar" aria-hidden>
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <figcaption>{r.name}</figcaption>
                    <small>
                      {r.where} &middot; {r.tag}
                    </small>
                  </div>
                  <span className="bz-stars" aria-label="5 out of 5 stars">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </span>
                </div>
                <blockquote>{r.text}</blockquote>
              </figure>
            ))}
          </div>
          <p className="bz-sample bz-reveal">Sample reviews written for this design demo.</p>
        </div>
      </section>

      {/* Crew */}
      <section className="bz-section bz-crew" id="crew">
        <div className="bz-wrap">
          <p className="bz-tag bz-reveal">06 / The crew</p>
          <h2 className="bz-title bz-reveal">
            Meet the crew. <em>They bring the blast.</em>
          </h2>
          <p className="bz-body bz-reveal">
            Same friendly faces on every job. Trained on every surface, insured, and proud of the finish line.
          </p>
          <div className="bz-crew-banner bz-reveal">
            <div className="bz-crew-photo" role="img" aria-label="Three smiling Blaze crew members beside the work truck" />
            <div className="bz-crew-plaques">
              {crew.map((c) => (
                <div key={c.name} className="bz-plaque">
                  <b>{c.name}</b>
                  <span>{c.role}</span>
                  <small>{c.note}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="bz-section bz-areas" id="areas">
        <div className="bz-wrap bz-areas-grid">
          <div className="bz-radar bz-reveal" aria-hidden>
            <i />
            <i />
            <i />
            <span>
              <svg viewBox="0 0 24 24" width="28" height="28">
                <path d="M13 2 5 14h6l-2 8 10-13h-6l2-7z" fill="#ff6a1a" />
              </svg>
            </span>
          </div>
          <div>
            <p className="bz-tag bz-reveal">07 / Where we work</p>
            <h2 className="bz-title bz-reveal">
              All over <em>Tampa Bay.</em>
            </h2>
            <p className="bz-body bz-reveal">Not on the list? Ask. If the crew is nearby, we will add you to the route.</p>
            <ul className="bz-pills">
              {areas.map((a, i) => (
                <li key={a} className="bz-reveal" style={{ "--i": i % 6 } as React.CSSProperties}>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bz-section bz-quote" id="quote">
        <div className="bz-wrap bz-quote-grid">
          <div>
            <p className="bz-tag bz-reveal">08 / Free quote</p>
            <h2 className="bz-title bz-reveal">
              Ready for the <em>big clean?</em>
            </h2>
            <p className="bz-body bz-reveal">
              Tell us what needs washing. A crew lead calls you with a firm price. No pressure, no surprise fees.
            </p>
            <ul className="bz-ticks bz-reveal">
              <li>Free photo check, no obligation</li>
              <li>Insured crew, own water and gear</li>
              <li>Free re-wash if we miss a spot</li>
            </ul>
            <a className="bz-bigphone bz-reveal" href={`tel:${TEL}`}>
              {PHONE}
            </a>
          </div>
          <div className="bz-reveal">
            <BzQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
