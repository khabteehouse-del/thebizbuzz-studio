import type { CSSProperties } from "react";
import {
  brand, img, fallback, marquee, numbers, pillars, signatures, special, chef, space, reviews, hours, goodToKnow,
} from "./data";
import { ReserveForm } from "./reserve-form";
import { LitText } from "./lit-text";
import { Btn } from "./ui";
import { Counter } from "./counter";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;
const bg = (n: string): CSSProperties => ({ backgroundImage: `url(${img(n)}), ${fallback}` });


const ic = {
  room: "M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5H3v-5z M5 16v3 M19 16v3 M6 9V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2",
  door: "M6 20V4h12v16 M4 20h16 M14 12h.01",
  flame: "M12 3c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 2 2 2 0-2-1-3 0-6z",
  wine: "M8 3h8l-1 7a3 3 0 0 1-6 0L8 3z M12 13v7 M9 20h6",
  shirt: "M9 4l-6 4 2 4 2-1v9h10v-9l2 1 2-4-6-4a3 3 0 0 1-6 0z",
  leaf: "M5 19c0-9 5-14 14-14 0 9-5 14-14 14z M5 19l8-8",
  star: "M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z",
  gift: "M4 10h16v10H4z M3 7h18v3H3z M12 7v13 M12 7c-2 0-4-1-4-3s3-2 4 3c1-5 4-5 4-3s-2 3-4 3",
};
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);
const spaceIcons = [ic.room, ic.door, ic.flame, ic.wine];
const knowIcons = [ic.shirt, ic.leaf, ic.star, ic.gift];

const Glyph = ({ k }: { k: string }) =>
  k === "Fire" ? (
    <svg viewBox="0 0 24 24" className="glyph flame" aria-hidden><path d="M12 2c1.2 3.6 5 5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.7 2.4-5 .2 2 1 3 2.4 3 0-3-1.6-4.6.2-8z" /></svg>
  ) : k === "Butter" ? (
    <svg viewBox="0 0 24 24" className="glyph drop" aria-hidden><path d="M12 2C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-12z" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" className="glyph clock" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9" /><path className="hand" d="M12 12V6" /><path className="hand2" d="M12 12l4 2" /></svg>
  );

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="aa-marquee" aria-hidden>
      <div className="track">
        {[0, 1].map((k) =>
          row.map((m, i) => (<span key={`${k}-${i}`}>{m}<i /></span>)),
        )}
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <section className="aa-sec aa-statement">
      <div className="aa-wrap">
        <p className="aa-eyebrow" data-reveal>Our idea</p>
        <LitText
          className="aa-big"
          text="The great kitchens of France, Italy and Spain, cooked with a lighter hand and an honest fire. Fewer things on the plate, each one done properly."
        />
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section className="aa-sec aa-pillars">
      <div className="aa-wrap grid">
        {pillars.map((p, i) => (
          <article key={p.k} className="aa-card pil" data-reveal style={d(i * 110)}>
            <div className="pimg">
              <div className="pic" style={bg(p.pic)} role="img" aria-label={`${p.k}`} />
              <span className="badge glass"><Glyph k={p.k} /></span>
              <span className="num">0{i + 1}</span>
            </div>
            <div className="ptxt">
              <h3>{p.k}.</h3>
              <h4>{p.t}</h4>
              <p>{p.d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Numbers() {
  return (
    <section className="aa-numbers">
      <div className="aa-wrap grid">
        {numbers.map((n, i) => (
          <div key={n.t} data-reveal style={d(i * 90)}>
            <p className="big"><Counter to={n.n} /><small>{n.u}</small></p>
            <p className="cap">{n.t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Signatures() {
  return (
    <section id="signatures" className="aa-sec aa-sigsec">
      <div className="aa-wrap">
        <p className="aa-eyebrow" data-reveal>Signatures</p>
        <h2 className="aa-h2" data-reveal>The plates we are <em>known</em> for.</h2>
      </div>
      <div className="aa-rail" data-reveal>
        {signatures.map((s) => (
          <figure key={s.name} className="aa-sig">
            <div className="arch">
              <div className="pic" style={bg(s.pic)} role="img" aria-label={s.name} />
              <span className="price">{s.price}</span>
            </div>
            <figcaption>
              <h3>{s.name}</h3>
              <p>{s.note}</p>
            </figcaption>
          </figure>
        ))}
        <div className="aa-sig end" aria-hidden><span>Swipe</span></div>
      </div>
    </section>
  );
}

export function Special() {
  const w = special.weekly;
  return (
    <section id="special" className="aa-sec aa-special">
      <div className="aa-wrap">
        <div className="panel">
          <div className="imgwrap" data-reveal="img">
            <div className="pic arch" style={bg("kitchen")} role="img" aria-label="The open kitchen" />
            <div className="aa-weekly glass">
              <p className="k">{w.tag}</p>
              <h3>{w.name}</h3>
              <p className="s">{w.d}</p>
              <span className="p">{w.price}</span>
            </div>
          </div>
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
            <div data-reveal><Btn label="Book the chef's table" href="#reserve" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Chef() {
  return (
    <section id="chef" className="aa-sec aa-chef">
      <div className="aa-wrap split">
        <div className="imgwrap" data-reveal="img">
          <div className="pic big" style={bg("chef")} role="img" aria-label={`Chef ${chef.name}`} />
          <blockquote className="glass">{chef.quote}</blockquote>
        </div>
        <div className="copy">
          <p className="aa-eyebrow" data-reveal>The chef</p>
          <h2 className="aa-h2" data-reveal>{chef.name}</h2>
          <p className="aa-role" data-reveal>{chef.role}</p>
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
        <h2 className="aa-h2" data-reveal>Built for <em>long</em> dinners.</h2>
        <div className="aa-bento">
          <div className="cell a" data-reveal="img"><div className="pic" style={bg("private")} role="img" aria-label="Private dining room" /><span className="glass tag">Private dining</span></div>
          <div className="cell b" data-reveal="img" style={d(100)}><div className="pic" style={bg("drinks")} role="img" aria-label="The bar" /><span className="glass tag">The bar</span></div>
          <div className="cell c" data-reveal="img" style={d(200)}><div className="pic" style={bg("ingredients")} role="img" aria-label="Seasonal ingredients" /><span className="glass tag">The market</span></div>
        </div>
        <ul className="aa-spacelist">
          {space.map((s, i) => (
            <li key={s.t} className="aa-card icard" data-reveal style={d(i * 70)}>
              <span className="ico"><Icon d={spaceIcons[i]} /></span>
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
          <figure key={r.s} className="aa-card" data-reveal style={d(i * 100)}>
            <span className="stars" aria-label="5 out of 5">{"★★★★★"}</span>
            <span className="qm" aria-hidden>&ldquo;</span>
            <blockquote>{r.q}</blockquote>
            <figcaption><i />{r.s}</figcaption>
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
        <h2 className="aa-h2" data-reveal>Reserve your <em>evening.</em></h2>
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
              <span className="ico"><Icon d={knowIcons[i]} /></span>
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
        <p className="aa-sub">{brand.line} {brand.handle} · {brand.address}</p>
        <div className="aa-backrow"><Btn label="Back to BizBuzz demos" href="/work#demos" variant="ghost" size="sm" /></div>
        <p className="small dim">Demo concept by BizBuzz Studio. Name, menu, prices and contact details are fictional.</p>
      </div>
      <p className="mark" aria-hidden>{brand.name}</p>
    </footer>
  );
}
