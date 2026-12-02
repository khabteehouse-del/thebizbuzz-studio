import type { CSSProperties } from "react";
import Image from "next/image";
import { CUR, cars, faqs, perks, reviews, stats, ticker } from "./data";
import { Btn, Stars } from "./ui";
import { Count } from "@/components/socal-sparkle/counter";
import { HScroll } from "./hscroll";
import { Finance } from "./finance";
import { Booking } from "./booking";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* Glowing light line that draws itself across the page when it scrolls into view. */
function Line() {
  return (
    <div className="rm-line" data-reveal aria-hidden>
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none">
        <defs>
          <linearGradient id="rm-lg" x1="0" x2="1">
            <stop offset="0" stopColor="#2f7bff" stopOpacity="0" />
            <stop offset=".3" stopColor="#2f7bff" />
            <stop offset=".7" stopColor="#e11d2e" />
            <stop offset="1" stopColor="#e11d2e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 20H520l40-14h320l40 14H1440" fill="none" stroke="url(#rm-lg)" strokeWidth="2" pathLength="1" />
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section className="rm-hero" id="hero">
      <div className="rm-hero-bg" aria-hidden />
      <div className="rm-hero-fade" aria-hidden />
      <div className="rm-beams" aria-hidden><i /><i /><i /></div>
      <div className="rm-wrap in">
        <div className="copy">
          <p className="rm-badge" data-reveal style={d(1700)}>
            <i /> Luxury dealership. By appointment.
          </p>
          <h1 className="rm-h1" data-reveal style={d(1850)}>
            Drive the
            <br />
            <em>extraordinary.</em>
          </h1>
          <p className="lede" data-reveal style={d(2000)}>
            A curated collection of the world&apos;s finest grand tourers and sport coupes, presented with
            the service a gentleman expects and a diva deserves.
          </p>
          <div className="cta" data-reveal style={d(2150)}>
            <Btn label="Book a test drive" href="#drive" size="lg" variant="gold" />
            <Btn label="View collection" href="#collection" variant="ghost" size="lg" />
          </div>
          <ul className="chips" data-reveal style={d(2300)}>
            <li><b>400+</b> collectors</li>
            <li><b>24h</b> concierge</li>
            <li><b>100%</b> certified</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const row = [...ticker, ...ticker];
  return (
    <div className="rm-marq" aria-label="Services">
      <div className="track">
        {row.map((t, i) => (<span key={i}>{t}<i /></span>))}
        {row.map((t, i) => (<span key={`b${i}`} aria-hidden>{t}<i /></span>))}
      </div>
    </div>
  );
}

export function Collection() {
  return (
    <section className="rm-collection" id="collection">
      <HScroll>
        <div className="rm-hs-intro">
          <p className="rm-eyebrow">The collection</p>
          <h2 className="rm-h2">Five cars. <em>One standard.</em></h2>
          <p className="sub">Keep scrolling. Each car is inspected, certified and presented ready to drive.</p>
          <span className="swipe" aria-hidden>Scroll or swipe</span>
        </div>
        {cars.map((c, i) => (
          <article key={c.id} className="rm-car rm-tilt">
            <div className="ph">
              <Image src={c.img} alt={c.name} width={1230} height={1395} loading="eager" sizes="(max-width: 900px) 80vw, 34vw" style={{ objectPosition: c.pos }} />
              <span className="no">0{i + 1}</span>
              <span className="tag">{c.tag}</span>
            </div>
            <div className="body">
              <h3>{c.name}</h3>
              <dl>
                <div><dt>0 to 60</dt><dd>{c.zero}</dd></div>
                <div><dt>Power</dt><dd>{c.power}</dd></div>
                <div><dt>Top speed</dt><dd>{c.top}</dd></div>
              </dl>
              <div className="row">
                <span className="pr">From {CUR}{c.price.toLocaleString("en-US")}</span>
                <a href="#drive" className="go">Drive it</a>
              </div>
            </div>
            <span className="glare" aria-hidden />
          </article>
        ))}
        <div className="rm-hs-end">
          <p className="rm-eyebrow">Looking for something rarer?</p>
          <h2 className="rm-h2">We will <em>find it.</em></h2>
          <Btn label="Request a car" href="#drive" size="lg" variant="gold" />
        </div>
      </HScroll>
    </section>
  );
}

export function Experience() {
  return (
    <section className="rm-sec" id="experience">
      <Line />
      <div className="rm-wrap">
        <div className="rm-head2">
          <p className="rm-eyebrow">The experience</p>
          <h2 className="rm-h2" data-reveal>Tailored for <em>him.</em> Made for <em>her.</em></h2>
          <p className="sub" data-reveal>
            Whether you arrive in a tailored suit or an evening gown, every detail is handled before you ask.
          </p>
        </div>
        <div className="rm-duo">
          <figure className="rm-reveal" data-reveal>
            <div className="mask"><Image src="/images/regent-motors/p1-gentleman-hd.jpg" alt="A gentleman in a navy three piece suit beside a red grand tourer" width={2466} height={2790} quality={90} sizes="(max-width: 800px) 100vw, 1000px" /></div>
            <figcaption><b>The Gentleman</b><span>Bespoke spec, private test drives and a specialist who knows his taste.</span></figcaption>
          </figure>
          <figure className="rm-reveal off" data-reveal style={d(150)}>
            <div className="mask"><Image src="/images/regent-motors/p2-diva-hd.jpg" alt="A woman in an emerald evening gown stepping out of a white luxury sedan" width={2460} height={2790} quality={90} loading="eager" sizes="(max-width: 800px) 100vw, 1000px" style={{ objectPosition: "60% 20%" }} /></div>
            <figcaption><b>The Diva</b><span>Glamour, comfort and a handover that feels like a red carpet moment.</span></figcaption>
          </figure>
        </div>
        <ul className="rm-perks">
          {perks.map((p, i) => (
            <li key={p.t} data-reveal style={d(i * 90)}>
              <span className="n">0{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Performance() {
  return (
    <section className="rm-sec perf" id="performance">
      <Line />
      <div className="rm-wrap rm-perf">
        <div className="txt">
          <p className="rm-eyebrow">Engineered presence</p>
          <h2 className="rm-h2" data-reveal>Power you can <em>feel.</em></h2>
          <p className="sub" data-reveal>
            Hand stitched leather, polished wood and ambient light that follows your mood. Every cockpit is
            built to make the drive the destination.
          </p>
          <div className="nums" data-reveal>
            {stats.map((s) => (
              <div key={s.l}><b><Count to={s.n} suffix={s.s} /></b><span>{s.l}</span></div>
            ))}
          </div>
        </div>
        <div className="vis" data-reveal>
          <div className="gauge" aria-hidden>
            <svg viewBox="0 0 300 200">
              <defs>
                <linearGradient id="rm-gg" x1="0" x2="1">
                  <stop offset="0" stopColor="#2f7bff" />
                  <stop offset=".6" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#e11d2e" />
                </linearGradient>
              </defs>
              <path d="M40 170A110 110 0 0 1 260 170" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="10" strokeLinecap="round" />
              <path className="arc" d="M40 170A110 110 0 0 1 260 170" fill="none" stroke="url(#rm-gg)" strokeWidth="10" strokeLinecap="round" pathLength="1" />
              <g className="needle"><path d="M150 170L150 70" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><circle cx="150" cy="170" r="9" fill="#e11d2e" /></g>
              <text x="150" y="150" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,.6)" letterSpacing="3">0 TO 60</text>
              <text x="150" y="192" textAnchor="middle" fontSize="26" fontWeight="800" fill="#fff">3.6s</text>
            </svg>
          </div>
          <div className="pic">
            <Image src="/images/regent-motors/p5-interior.jpg" alt="Cream leather interior with polished wood and blue ambient light" width={1233} height={1383} sizes="(max-width: 900px) 90vw, 40vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Showroom() {
  return (
    <section className="rm-show" id="showroom">
      <div className="frame" data-reveal>
        <div className="img">
          <Image src="/images/regent-motors/p6-showroom.jpg" alt="The Regent Motors showroom with luxury cars in green, red, blue and white" width={1230} height={1383} sizes="100vw" />
        </div>
        <div className="shade" aria-hidden />
        <div className="rm-wrap over">
          <p className="rm-eyebrow">The showroom</p>
          <h2 className="rm-h2 big">Walk in. <em>Drive out.</em></h2>
          <p className="sub">Open by appointment, day or night. Coffee is on us.</p>
          <Btn label="Book a private viewing" href="#drive" size="lg" variant="gold" />
        </div>
      </div>
    </section>
  );
}

export function FinanceSec() {
  return (
    <section className="rm-sec" id="finance">
      <Line />
      <div className="rm-wrap">
        <div className="rm-head2">
          <p className="rm-eyebrow">Finance</p>
          <h2 className="rm-h2" data-reveal>Plan your <em>monthly.</em></h2>
          <p className="sub" data-reveal>Slide the numbers and see your estimate instantly.</p>
        </div>
        <div data-reveal><Finance /></div>
      </div>
    </section>
  );
}

export function Drive() {
  return (
    <section className="rm-sec drive" id="drive">
      <div className="rm-wrap rm-drive">
        <div className="pic" data-reveal>
          <Image src="/images/regent-motors/p7-keys.jpg" alt="A gentleman handing car keys to a woman in a red evening gown" width={1233} height={1383} sizes="(max-width: 900px) 90vw, 40vw" />
        </div>
        <div className="txt">
          <p className="rm-eyebrow">Test drive</p>
          <h2 className="rm-h2" data-reveal>Your keys are <em>waiting.</em></h2>
          <p className="sub" data-reveal>Choose a car and a day. We prepare it, charge it, and meet you at the door.</p>
          <div data-reveal><Booking /></div>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="rm-sec" id="reviews">
      <div className="rm-wrap">
        <div className="rm-head2 center">
          <p className="rm-eyebrow">Collectors say</p>
          <h2 className="rm-h2" data-reveal>Five star <em>service.</em></h2>
        </div>
        <div className="rm-revs">
          {reviews.map((r, i) => (
            <blockquote key={r.n} data-reveal style={d(i * 100)}>
              <Stars />
              <p>{r.t}</p>
              <cite>{r.n}</cite>
            </blockquote>
          ))}
        </div>
        <p className="note" data-reveal>Sample reviews for the preview. Real reviews replace these before launch.</p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="rm-sec" id="faq">
      <div className="rm-wrap narrow">
        <div className="rm-head2 center">
          <p className="rm-eyebrow">Good to know</p>
          <h2 className="rm-h2" data-reveal>Questions, <em>answered.</em></h2>
        </div>
        <div className="rm-faq" data-reveal>
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}<i aria-hidden /></summary><p>{f.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="rm-final">
      <div className="bar" aria-hidden />
      <div className="rm-wrap">
        <p className="rm-eyebrow">Ready when you are</p>
        <h2 className="rm-h2 big" data-reveal>The road is <em>yours.</em></h2>
        <p className="sub" data-reveal>Speak to a specialist today. No pressure, only passion for great cars.</p>
        <div className="cta" data-reveal>
          <Btn label="Book a test drive" href="#drive" size="lg" variant="gold" />
          <Btn label="View collection" href="#collection" size="lg" variant="light" />
        </div>
      </div>
    </section>
  );
}

export function Foot() {
  return (
    <footer className="rm-foot">
      <div className="rm-wrap">
        <p className="logo">REGENT <b>MOTORS</b></p>
        <p>Luxury and performance cars, by appointment.</p>
        <p className="small">Private website preview prepared by BizBuzz. Name, figures and reviews shown are samples.</p>
      </div>
    </footer>
  );
}
