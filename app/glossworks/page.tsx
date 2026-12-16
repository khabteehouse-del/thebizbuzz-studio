import { GwHero } from "@/components/glossworks/hero";
import { GwCar } from "@/components/glossworks/car";
import { GwFlare } from "@/components/glossworks/flare";
import { GwCrew } from "@/components/glossworks/crew";
import { GwEstimator } from "@/components/glossworks/estimator";
import { GwBookForm } from "@/components/glossworks/quote-form";
import { GwZipCheck } from "@/components/glossworks/zip-check";
import {
  PHONE,
  TEL,
  areas,
  inside,
  outside,
  packages,
  plans,
  reviews,
  steps,
} from "@/components/glossworks/data";

const PKG_IMG: Record<string, string> = {
  express: "ext-8",
  full: "ext-7",
  ceramic: "ext-3",
};

const img = (n: string) => `/images/glossworks/${n}.webp`;

export default function GlossworksPage() {
  return (
    <>
      <GwHero />
      <GwCar />

      {/* Packages */}
      <section className="gw-section gw-split" data-gw-car="front" id="packages">
        <div className="gw-wrap">
          <p className="gw-tag gw-reveal">
            <i>01</i> Packages
          </p>
          <h2 className="gw-title gw-reveal">
            Pick your <em>shine.</em>
          </h2>
          <p className="gw-body gw-reveal">
            Three clear packages, one honest price. Every detail is done at your home or office, with our own water and
            power.
          </p>
          <div className="gw-pkgs">
            {packages.map((p, i) => (
              <article key={p.id} className={`gw-pkg gw-reveal ${p.id === "full" ? "is-hot" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <div className="gw-pkg-img" style={{ backgroundImage: `url(${img(PKG_IMG[p.id])})` }} role="img" aria-label={`${p.name} result`}>
                  <span className="gw-pkg-tag">{p.tag}</span>
                </div>
                <div className="gw-pkg-body">
                  <h3>{p.name}</h3>
                  <p className="gw-pkg-text">{p.text}</p>
                  <p className="gw-pkg-price">
                    <small>from</small> <sup>$</sup>
                    {p.from}
                  </p>
                  <ul>
                    {p.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <a href="#estimate" className={`gw-btn ${p.id === "full" ? "gw-btn-chrome" : "gw-btn-line"}`}>
                    <span>Price this package</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="gw-section gw-details gw-split" data-gw-car="wheel" id="details">
        <div className="gw-wrap">
          <p className="gw-tag gw-reveal">
            <i>02</i> Zoom in
          </p>
          <h2 className="gw-title gw-reveal">
            Every panel, <em>every corner.</em>
          </h2>
          <p className="gw-body gw-reveal">
            The big shine is only half of it. These are the small places we spend the most time on.
          </p>

          <h3 className="gw-sub gw-reveal">Outside</h3>
          <div className="gw-grid">
            {outside.map((d, i) => (
              <figure key={d.img} className="gw-tile gw-reveal" style={{ "--i": i % 4 } as React.CSSProperties}>
                <img src={img(d.img)} alt={d.t} loading="lazy" decoding="async" />
                <figcaption>
                  <b>{d.t}</b>
                  <span>{d.d}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <h3 className="gw-sub gw-reveal">Inside and under the hood</h3>
          <div className="gw-grid">
            {inside.map((d, i) => (
              <figure key={d.img} className="gw-tile gw-reveal" style={{ "--i": i % 4 } as React.CSSProperties}>
                <img src={img(d.img)} alt={d.t} loading="lazy" decoding="async" />
                <figcaption>
                  <b>{d.t}</b>
                  <span>{d.d}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="gw-section gw-proof" id="proof">
        <div className="gw-wrap">
          <p className="gw-tag gw-reveal">
            <i>03</i> Proof
          </p>
          <h2 className="gw-title gw-reveal">
            Burned <em>clean.</em>
          </h2>
          <p className="gw-body gw-reveal">Watch blue and red fire sweep across the car and burn the mud away. Same car, same driveway, no tricks.</p>
          <div className="gw-reveal">
            <GwFlare />
          </div>
        </div>
      </section>

      {/* Estimator */}
      <section className="gw-section" id="estimate">
        <div className="gw-wrap">
          <p className="gw-tag gw-reveal">
            <i>04</i> Price check
          </p>
          <h2 className="gw-title gw-reveal">
            Know the price <em>before you call.</em>
          </h2>
          <div className="gw-reveal">
            <GwEstimator />
          </div>
        </div>
      </section>

      {/* Club */}
      <section className="gw-section gw-club gw-split" data-gw-car="rear" id="club">
        <div className="gw-wrap">
          <p className="gw-tag gw-reveal">
            <i>05</i> The Club
          </p>
          <h2 className="gw-title gw-reveal">
            Never wash it <em>yourself again.</em>
          </h2>
          <p className="gw-body gw-reveal">
            Join once. The van shows up on a schedule you pick, and your car stays showroom clean all year.
          </p>
          <div className="gw-plans">
            {plans.map((p, i) => (
              <article key={p.id} className={`gw-plan gw-reveal ${p.hot ? "is-hot" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                {p.hot && <span className="gw-plan-flag">Best value</span>}
                <h3>{p.name}</h3>
                <p className="gw-plan-text">{p.text}</p>
                <p className="gw-plan-price">
                  <sup>$</sup>
                  {p.price}
                  <small>/ month</small>
                </p>
                <ul>
                  {p.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a href="#book" className={`gw-btn ${p.hot ? "gw-btn-chrome" : "gw-btn-line"}`}>
                  <span>Join {p.name}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage and steps */}
      <section className="gw-section gw-cover gw-split" data-gw-car="side" id="coverage">
        <div className="gw-wrap gw-cover-grid">
          <div>
            <p className="gw-tag gw-reveal">
              <i>06</i> We come to you
            </p>
            <h2 className="gw-title gw-reveal">
              Your driveway is <em>the studio.</em>
            </h2>
            <p className="gw-body gw-reveal">Type your ZIP and see if the van reaches you this week.</p>
            <div className="gw-reveal">
              <GwZipCheck />
            </div>
            <ul className="gw-pills">
              {areas.map((a, i) => (
                <li key={a} className="gw-reveal" style={{ "--i": i % 6 } as React.CSSProperties}>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
          <ol className="gw-steps">
            {steps.map((s, i) => (
              <li key={s.n} className="gw-step gw-reveal" style={{ "--i": i } as React.CSSProperties}>
                <span className="gw-step-n" aria-hidden>
                  {s.n}
                </span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <span className="gw-step-badge">{s.b}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="gw-section gw-split" data-gw-car="front" id="reviews">
        <div className="gw-wrap">
          <p className="gw-tag gw-reveal">
            <i>07</i> Owners say
          </p>
          <h2 className="gw-title gw-reveal">
            Shiny cars. <em>Loud reviews.</em>
          </h2>
          <div className="gw-rev-grid">
            {reviews.map((r, i) => (
              <figure key={r.name} className="gw-rev gw-reveal" style={{ "--i": i } as React.CSSProperties}>
                <span className="gw-rev-q" aria-hidden>
                  &ldquo;
                </span>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <b>{r.name}</b>
                  <small>
                    {r.where} &middot; {r.tag}
                  </small>
                  <span className="gw-stars" aria-label="5 out of 5 stars">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="gw-sample gw-reveal">Sample reviews written for this design demo.</p>
        </div>
      </section>

      <GwCrew />

      {/* Book */}
      <section className="gw-section gw-book" id="book">
        <div className="gw-wrap gw-book-grid">
          <div>
            <p className="gw-tag gw-reveal">
              <i>09</i> Book
            </p>
            <h2 className="gw-title gw-reveal">
              Ready for the <em>mirror finish?</em>
            </h2>
            <p className="gw-body gw-reveal">
              Tell us the car and a good time. A detailer confirms by text, usually within the hour on working days.
            </p>
            <ul className="gw-ticks gw-reveal">
              <li>Own water, power and tools</li>
              <li>Fully insured detailers</li>
              <li>Free touch up if we miss a spot</li>
            </ul>
            <a className="gw-bigphone gw-reveal" href={`tel:${TEL}`}>
              {PHONE}
            </a>
          </div>
          <div className="gw-reveal">
            <GwBookForm />
          </div>
        </div>
      </section>
    </>
  );
}
