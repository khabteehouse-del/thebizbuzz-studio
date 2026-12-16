import Image from "next/image";
import { VdHero } from "@/components/veridane/hero";
import { VdMotion } from "@/components/veridane/motion";
import {
  ALT,
  IMG,
  campusStrip,
  faculties,
  scholarships,
  stats,
  steps,
  voices,
} from "@/components/veridane/data";

const ICONS: Record<string, string> = {
  chip: "M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M7 7h10v10H7zM10 10h4v4h-4z",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  pulse: "M3 12h4l2-6 4 12 2-6h6",
  scale: "M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0zM8 21h8",
  brush: "M4 20c4 0 5-2 5-4a3 3 0 0 1 3-3M12 13L20 4l-1-1-9 8M4 20c1 0 2 0 2-1",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8",
};

export default function VeridaneHome() {
  return (
    <>
      <VdMotion />
      <VdHero />

      {/* Numbers */}
      <section className="vd-stats" aria-label="Veridane in numbers">
        <div className="vd-wrap vd-stats-grid">
          {stats.map((s) => (
            <div key={s.l}>
              <b>{s.n}</b>
              <span>{s.l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="vd-sec">
        <div className="vd-wrap">
          <p className="vd-kicker">Programmes</p>
          <h2 className="vd-h2">Six faculties. One hundred and forty ways to begin.</h2>
          <div className="vd-fac-grid">
            {faculties.map((f) => (
              <article key={f.name} className="vd-fac">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={ICONS[f.icon]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3>{f.name}</h3>
                <em>{f.count}</em>
                <ul>
                  {f.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transatlantic: navy, white and red bands */}
      <section className="vd-trans" aria-label="British and American recognition">
        <div className="vd-trans-navy">
          <h3>British honours degrees</h3>
          <p>Three year honours programmes built on the British framework, with tutorials, dissertations and external examiners.</p>
        </div>
        <div className="vd-trans-white">
          <h3>One campus</h3>
          <p>Small seminar groups, open labs and studios that stay lit until midnight. Everyone studies in the same place.</p>
        </div>
        <div className="vd-trans-red">
          <h3>American credit transfer</h3>
          <p>Credits that count at partner universities across the United States, so you can transfer or finish a year abroad.</p>
        </div>
      </section>

      {/* Why Veridane: photo and points */}
      <section className="vd-sec vd-why">
        <div className="vd-wrap vd-why-grid">
          <div className="vd-why-photos">
            <div className="vd-ph vd-ph-a">
              <Image src={`${IMG}/t12.webp`} alt={ALT.t12} fill sizes="(max-width: 900px) 60vw, 25vw" unoptimized />
            </div>
            <div className="vd-ph vd-ph-b">
              <Image src={`${IMG}/t03.webp`} alt={ALT.t03} fill sizes="(max-width: 900px) 50vw, 22vw" unoptimized />
            </div>
            <div className="vd-ph vd-ph-c">
              <Image src={`${IMG}/t06.webp`} alt={ALT.t06} fill sizes="(max-width: 900px) 40vw, 18vw" unoptimized />
            </div>
          </div>
          <div>
            <p className="vd-kicker">Why Veridane</p>
            <h2 className="vd-h2">Teachers who know your name.</h2>
            <ul className="vd-why-list">
              <li>
                <b>Personal advisers.</b> Every student has a named adviser from the first week to graduation.
              </li>
              <li>
                <b>Real projects.</b> Final year work is set by employers and judged by them too.
              </li>
              <li>
                <b>Open for everyone.</b> Step free buildings, quiet rooms, prayer rooms and a counselling team on site.
              </li>
              <li>
                <b>Built to be worked in.</b> Labs, studios and the library stay open late, seven days a week.
              </li>
            </ul>
            <a href="/veridane/apply" className="vd-btn">
              Start your application
            </a>
          </div>
        </div>
      </section>

      {/* Admissions timeline */}
      <section id="admissions" className="vd-sec vd-adm">
        <div className="vd-wrap">
          <p className="vd-kicker">Admissions</p>
          <h2 className="vd-h2">Four steps from curious to enrolled.</h2>
          <ol className="vd-steps">
            {steps.map((s) => (
              <li key={s.n}>
                <b>{s.n}</b>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="vd-dates">
            <span>Spring intake closes 28 February</span>
            <span>Autumn intake closes 30 June</span>
          </p>
        </div>
      </section>

      {/* Scholarships */}
      <section id="scholarships" className="vd-sec vd-sch">
        <div className="vd-wrap">
          <p className="vd-kicker">Scholarships</p>
          <h2 className="vd-h2">Talent should never be turned away by a fee.</h2>
          <div className="vd-sch-grid">
            {scholarships.map((s) => (
              <article key={s.t}>
                <em>{s.a}</em>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Campus strip: an accordion, no scrolling */}
      <section id="campus" className="vd-camp" aria-label="Campus life">
        <div className="vd-wrap vd-camp-head">
          <p className="vd-kicker">Campus life</p>
          <h2 className="vd-h2">Sport at sunrise, music after dark.</h2>
        </div>
        <div className="vd-camp-strip">
          {campusStrip.map((c) => (
            <figure key={c.img} tabIndex={0}>
              <Image src={`${IMG}/${c.img}.webp`} alt={ALT[c.img]} fill sizes="(max-width: 900px) 50vw, 25vw" unoptimized />
              <figcaption>{c.t}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Student voices */}
      <section className="vd-sec vd-voices">
        <div className="vd-wrap">
          <p className="vd-kicker">Student voices</p>
          <h2 className="vd-h2">In their words.</h2>
          <div className="vd-voice-grid">
            {voices.map((v) => (
              <figure key={v.n}>
                <blockquote>{v.q}</blockquote>
                <figcaption>
                  <span className="vd-avatar">
                    <Image src={`${IMG}/${v.img}.webp`} alt="" fill sizes="56px" unoptimized />
                  </span>
                  <span>
                    <strong>{v.n}</strong>
                    {v.p}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Final call */}
      <section className="vd-final">
        <div className="vd-wrap vd-final-in">
          <h2>Your place is waiting.</h2>
          <p>Applications for the spring intake close on 28 February.</p>
          <a href="/veridane/apply" className="vd-btn vd-btn-light">
            Apply now
          </a>
        </div>
      </section>
    </>
  );
}
