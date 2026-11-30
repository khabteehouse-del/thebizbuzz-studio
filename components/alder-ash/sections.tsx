import type { CSSProperties } from "react";
import {
  brand, img, fallback, marquee, pillars, signatures, special, chef, space, reviews, hours, goodToKnow,
} from "./data";
import { ReserveForm } from "./reserve-form";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;
const bg = (n: string): CSSProperties => ({ backgroundImage: `url(${img(n)}), ${fallback}` });

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="aa-marquee" aria-hidden>
      <div className="track">
        {row.map((m, i) => (
          <span key={i}>{m}<i /></span>
        ))}
        {row.map((m, i) => (
          <span key={`b${i}`}>{m}<i /></span>
        ))}
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <section className="aa-sec aa-statement">
      <div className="aa-wrap">
        <p className="aa-eyebrow" data-reveal>Our idea</p>
        <h2 className="aa-big" data-reveal>
          Continental, <em>considered.</em>
        </h2>
        <p className="aa-lead" data-reveal style={d(100)}>
          The great kitchens of France, Italy and Spain, cooked with a lighter hand and an honest fire. Fewer things on the plate, each one done properly.
        </p>
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section className="aa-sec aa-pillars">
      <div className="aa-wrap grid">
        {pillars.map((p, i) => (
          <article key={p.k} data-reveal style={d(i * 90)}>
            <span className="num">0{i + 1}</span>
            <h3>{p.k}.</h3>
            <h4>{p.t}</h4>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Signatures() {
  return (
    <section id="signatures" className="aa-sec">
      <div className="aa-wrap">
        <p className="aa-eyebrow" data-reveal>Signatures</p>
        <h2 className="aa-h2" data-reveal>The plates we are known for.</h2>
        <div className="aa-sigs">
          {signatures.map((s, i) => (
            <figure key={s.name} data-reveal style={d(i * 80)}>
              <div className="pic" style={bg(s.pic)} role="img" aria-label={s.name} />
              <figcaption>
                <div className="row"><h3>{s.name}</h3><span>{s.price}</span></div>
                <p>{s.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Special() {
  const w = special.weekly;
  return (
    <section id="special" className="aa-sec aa-special">
      <div className="aa-wrap split">
        <div className="pic tall" style={bg("kitchen")} role="img" aria-label="The open kitchen" data-reveal />
        <div className="copy">
          <p className="aa-eyebrow" data-reveal>{special.tag}</p>
          <h2 className="aa-h2" data-reveal>{special.title}</h2>
          <p className="aa-lead" data-reveal>{special.lead}</p>
          <ol className="aa-courses" data-reveal>
            {special.courses.map((c) => (<li key={c}>{c}</li>))}
          </ol>
          <div className="aa-priceline" data-reveal>
            <span><b>{special.price}</b> per guest</span>
            <span>Wine pairing <b>+{special.pairing}</b></span>
          </div>
          <a href="#reserve" className="aa-btn" data-reveal>Book the chef&apos;s table</a>

          <div className="aa-weekly" data-reveal>
            <p className="aa-eyebrow">{w.tag}</p>
            <h3>{w.name}</h3>
            <p>{w.d}</p>
            <span className="p">{w.price}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Chef() {
  return (
    <section id="chef" className="aa-sec aa-chef">
      <div className="aa-wrap split rev">
        <div className="pic tall" style={bg("chef")} role="img" aria-label={`Chef ${chef.name}`} data-reveal />
        <div className="copy">
          <p className="aa-eyebrow" data-reveal>The chef</p>
          <h2 className="aa-h2" data-reveal>{chef.name}</h2>
          <p className="aa-role" data-reveal>{chef.role}</p>
          <blockquote data-reveal>{chef.quote}</blockquote>
          <p className="aa-lead" data-reveal>{chef.bio}</p>
          <dl className="aa-facts" data-reveal>
            {chef.facts.map(([a, b]) => (
              <div key={a}><dt>{a}</dt><dd>{b}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Space() {
  return (
    <section id="space" className="aa-sec">
      <div className="aa-wrap">
        <p className="aa-eyebrow" data-reveal>The room</p>
        <h2 className="aa-h2" data-reveal>Built for long dinners.</h2>
        <div className="aa-space">
          <div className="pic wide" style={bg("private")} role="img" aria-label="Private dining room" data-reveal />
          <div className="pic" role="img" aria-label="The bar" data-reveal style={{ ...bg("drinks"), ...d(80) }} />
          <div className="pic" role="img" aria-label="Seasonal ingredients" data-reveal style={{ ...bg("ingredients"), ...d(160) }} />
        </div>
        <ul className="aa-spacelist">
          {space.map((s, i) => (
            <li key={s.t} data-reveal style={d(i * 70)}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="aa-sec aa-reviews">
      <div className="aa-wrap grid">
        {reviews.map((r, i) => (
          <figure key={r.s} data-reveal style={d(i * 90)}>
            <blockquote>{r.q}</blockquote>
            <figcaption>{r.s}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" className="aa-sec aa-visit">
      <div className="aa-wrap">
        <p className="aa-eyebrow" data-reveal>Visit</p>
        <h2 className="aa-h2" data-reveal>Reserve your evening.</h2>
        <div className="aa-visitgrid">
          <div id="reserve" className="aa-reserve" data-reveal>
            <ReserveForm />
          </div>
          <div className="aa-info" data-reveal style={d(100)}>
            <h3>Hours</h3>
            <ul className="aa-hours">
              {hours.map(([a, b]) => (<li key={a}><span>{a}</span><span>{b}</span></li>))}
            </ul>
            <h3>Find us</h3>
            <p>{brand.address}</p>
            <p><a href={brand.phoneHref}>{brand.phone}</a></p>
            <p><a href={`mailto:${brand.email}`}>{brand.email}</a></p>
            <iframe
              title="Map"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(brand.mapQuery)}&output=embed`}
            />
          </div>
        </div>
        <ul className="aa-know">
          {goodToKnow.map(([a, b], i) => (
            <li key={a} data-reveal style={d(i * 70)}>
              <h4>{a}</h4>
              <p>{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Foot() {
  return (
    <footer className="aa-foot">
      <div className="aa-wrap">
        <p className="mark">{brand.name}</p>
        <p className="aa-sub">{brand.line}</p>
        <p className="small">{brand.handle} · {brand.address}</p>
        <p className="small dim">Demo concept by BizBuzz Studio. Name, menu, prices and contact details are fictional.</p>
      </div>
    </footer>
  );
}
