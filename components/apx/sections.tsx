import type { CSSProperties } from "react";
import Image from "next/image";
import { details, faqs, phases, programs, reviews, services, stats, ticker, wall } from "./data";
import { Btn, Ring, Stars } from "./ui";
import { Count } from "@/components/socal-sparkle/counter";
import { HScroll } from "./hscroll";
import { Plans } from "./plans";
import { Booking } from "./booking";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const side = (i: number) => (i % 2 === 0 ? "l" : "r");

export function Hero() {
  return (
    <section className="ax-hero" id="hero">
      <div className="ax-hero-media" aria-hidden>
        <Image src="/images/apx/hero.jpg" alt="" fill priority sizes="100vw" className="img" />
        <i className="fade" />
      </div>
      <div className="ax-wrap in">
        <div className="copy">
          <p className="ax-badge" data-reveal style={d(1700)}>
            <i /> Now open. By membership.
          </p>
          <h1 className="ax-h1" data-reveal style={d(1850)}>
            Earn your
            <br />
            <em>edge.</em>
          </h1>
          <p className="lede" data-reveal style={d(2000)}>
            The most advanced training club in the city. Body shaping, fat loss, muscle gain, physio and a
            mentor on every floor.
          </p>
          <div className="cta" data-reveal style={d(2150)}>
            <Ring href="#trial" />
            <Btn label="See programs" href="#programs" variant="ghost" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const row = [...ticker, ...ticker];
  return (
    <div className="ax-marq" aria-hidden>
      <div className="strip">
        <div className="track">
          {row.map((t, i) => (
            <span key={i}>
              {t}
              <i />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Challenge() {
  return (
    <section className="ax-chal" id="challenge" data-fill>
      <div className="ax-wrap">
        <div className="ax-head2" data-slide="l">
          <p className="ax-kick">The signature program</p>
          <h2 className="ax-h2">
            The 44 day <em>challenge.</em>
          </h2>
          <p className="sub">
            Four phases, one mentor, one dietician plan and measurements at the start, middle and end. Forty
            four days to change how you train for good.
          </p>
        </div>
        <div className="grid">
          <div className="visual" data-slide="l">
            <Image src="/images/apx/p4-challenge.jpg" alt="Members finishing the challenge together" fill sizes="(min-width: 900px) 46vw, 92vw" className="img" />
            <div className="dayBox">
              <span className="lab">Day</span>
              <span className="day" data-day data-v="01" aria-hidden />
              <span className="of">of 44</span>
            </div>
          </div>
          <div className="phases">
            <div className="rail" aria-hidden><i /></div>
            {phases.map((p, i) => (
              <article className="ph" key={p.t} data-slide={side(i + 1)}>
                <span className="n">0{i + 1}</span>
                <div>
                  <p className="dd">{p.d}</p>
                  <h3>{p.t}</h3>
                  <p>{p.p}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="cta" data-slide="u">
          <Btn label="Start the challenge" href="#trial" variant="hot" size="lg" />
        </div>
      </div>
    </section>
  );
}

export function Programs() {
  return (
    <section className="ax-prog" id="programs">
      <HScroll>
        <div className="ax-hs-intro">
          <p className="ax-kick">Programs</p>
          <h2 className="ax-h2">
            Train <em>your</em> way.
          </h2>
          <p className="sub">Four zones, each with its own coaches, equipment and plan. Scroll to move through them.</p>
          <span className="swipe">Scroll or swipe</span>
        </div>
        {programs.map((p, i) => (
          <article className="ax-card" key={p.id}>
            <div className="pic">
              <Image src={p.img} alt={p.name} fill loading="eager" sizes="(min-width: 900px) 34vw, 82vw" className="img" style={{ objectPosition: p.pos }} />
              <span className="num">0{i + 1}</span>
              <span className="tag">{p.tag}</span>
            </div>
            <div className="txt">
              <h3>{p.name}</h3>
              <p>{p.d}</p>
              <ul>
                {p.pts.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <div className="ax-hs-end">
          <h3>Not sure which fits?</h3>
          <p>Book a free counsellor session and leave with a plan.</p>
          <Btn label="Book a session" href="#trial" />
        </div>
      </HScroll>
    </section>
  );
}

export function Detail() {
  return (
    <section className="ax-detail" id="detail">
      <div className="ax-wrap">
        <div className="ax-head2 center" data-slide="u">
          <p className="ax-kick">Built in the details</p>
          <h2 className="ax-h2">
            Every rep <em>shows.</em>
          </h2>
        </div>
        <div className="strip">
          {details.map((x, i) => (
            <figure className="slab" key={x.cap} data-slide={side(i)}>
              <Image src={x.img} alt={`${x.cap} close up`} fill sizes="(min-width: 900px) 24vw, 46vw" className="img" />
              <figcaption>{x.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="ax-serv" id="services">
      <div className="ax-wrap">
        <div className="ax-head2" data-slide="l">
          <p className="ax-kick">Everything under one roof</p>
          <h2 className="ax-h2">
            Experts on <em>call.</em>
          </h2>
          <p className="sub">Your results are not only a workout. Mentors, physio, nutrition and supplement advice sit beside the gym floor.</p>
        </div>
        <div className="grid">
          <article className="mentors" data-slide="l">
            <p className="ax-kick">01</p>
            <h3>Elite mentors</h3>
            <p>Strength, physique, women&apos;s coaching and mobility mentors who plan your weeks and check your form, not just count your reps.</p>
            <ul>
              <li>Strength mentors</li>
              <li>Physique and shaping mentors</li>
              <li>Women&apos;s coaching team</li>
              <li>Mobility and conditioning coaches</li>
            </ul>
            <Btn label="Meet your mentor" href="#trial" size="sm" />
          </article>
          {services.map((s, i) => (
            <article className="svc" key={s.id} data-slide={side(i + 1)}>
              <div className="pic">
                <Image src={s.img} alt={s.name} fill sizes="(min-width: 900px) 30vw, 92vw" className="img" />
                <span className="num">0{i + 2}</span>
              </div>
              <h3>{s.name}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Wall() {
  return (
    <section className="ax-wall" id="floor">
      <div className="ax-wrap">
        <div className="ax-head2 center" data-slide="u">
          <p className="ax-kick">The floor</p>
          <h2 className="ax-h2">
            Faces of <em>APX.</em>
          </h2>
        </div>
        <div className="mosaic">
          {wall.map((w, i) => (
            <figure className={`t t${i + 1}`} key={w.cap} data-slide={side(i)}>
              <Image src={w.img} alt={w.cap} fill sizes="(min-width: 900px) 26vw, 46vw" className="img" style={{ objectPosition: w.pos }} />
              <figcaption>{w.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="ax-stats" aria-label="Club in numbers">
      <div className="ax-wrap">
        <div className="row">
          {stats.map((s, i) => (
            <div key={s.l} data-slide={i < 2 ? "l" : "r"}>
              <b><Count to={s.n} suffix={s.s} /></b>
              <span>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PlansSec() {
  return (
    <section className="ax-plan-sec" id="plans">
      <div className="ax-wrap">
        <div className="ax-head2 center" data-slide="u">
          <p className="ax-kick">Membership</p>
          <h2 className="ax-h2">
            Pick your <em>level.</em>
          </h2>
        </div>
        <Plans />
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="ax-rev" id="reviews">
      <div className="ax-wrap">
        <div className="ax-head2" data-slide="l">
          <p className="ax-kick">Members</p>
          <h2 className="ax-h2">
            Proof, <em>not promises.</em>
          </h2>
        </div>
        <div className="grid">
          {reviews.map((r, i) => (
            <figure key={r.n} data-slide={i === 0 ? "l" : i === 1 ? "u" : "r"}>
              <Stars />
              <blockquote>{r.t}</blockquote>
              <figcaption>{r.n}</figcaption>
            </figure>
          ))}
        </div>
        <p className="note">Sample reviews for this preview.</p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="ax-faq" id="faq">
      <div className="ax-wrap narrow">
        <div className="ax-head2 center" data-slide="u">
          <p className="ax-kick">Questions</p>
          <h2 className="ax-h2">
            Good to <em>know.</em>
          </h2>
        </div>
        <div className="list">
          {faqs.map((f, i) => (
            <details key={f.q} data-slide={side(i)}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="ax-final" id="trial">
      <div className="ax-wrap">
        <div className="copy" data-slide="l">
          <p className="ax-kick">Free trial day</p>
          <h2 className="ax-h2">
            Your first day is <em>on us.</em>
          </h2>
          <p className="sub">Tour the club, meet a mentor and leave with a starter plan. No pressure, no contract.</p>
        </div>
        <div className="formbox" data-slide="r">
          <Booking />
        </div>
      </div>
    </section>
  );
}

export function Foot() {
  return (
    <footer className="ax-foot">
      <div className="ax-wrap">
        <p className="brand">APX <span>Athletic Club</span></p>
        <p className="small">Private website preview prepared by BizBuzz. Name, prices and reviews shown are samples.</p>
      </div>
    </footer>
  );
}
