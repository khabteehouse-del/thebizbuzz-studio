import Image from "next/image";
import { VdHero } from "@/components/veridane/hero";
import { VdMotion } from "@/components/veridane/motion";
import { Programmes } from "@/components/veridane/programmes";
import {
  ALT,
  IMG,
  campusStrip,
  scholarships,
  stats,
  steps,
  voices,
} from "@/components/veridane/data";
import { centres, news, partners, pillars, researchNums, team, timeline } from "@/components/veridane/data2";

const PILLAR_ICONS = [
  "M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5",
  "M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM14.5 14.5L20 20M8 10h4M10 8v4",
  "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
];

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

      {/* Vision and mission */}
      <section id="vision" className="vd-vision">
        <div className="vd-wrap">
          <p className="vd-kicker vd-kicker-light">Vision and mission</p>
          <h2 className="vd-vision-quote">
            To be the university where every curious mind finds the people, the place and the push to do work that matters.
          </h2>
          <div className="vd-pillars">
            {pillars.map((p, i) => (
              <article key={p.t}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={PILLAR_ICONS[i]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
          <ol className="vd-timeline" aria-label="Our history">
            {timeline.map((t) => (
              <li key={t.y}>
                <b>{t.y}</b>
                <span>{t.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="vd-sec vd-prog">
        <div className="vd-wrap">
          <p className="vd-kicker">Programmes</p>
          <h2 className="vd-h2">Six faculties. One hundred and forty ways to begin.</h2>
          <Programmes />
        </div>
      </section>

      {/* Transatlantic */}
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

      {/* Why Veridane */}
      <section className="vd-sec vd-why">
        <div className="vd-wrap vd-why-grid">
          <div className="vd-why-photos">
            <div className="vd-ph vd-ph-a">
              <Image src={`${IMG}/t08.webp`} alt={ALT.t08} fill sizes="(max-width: 900px) 60vw, 25vw" unoptimized />
            </div>
            <div className="vd-ph vd-ph-b">
              <Image src={`${IMG}/t15.webp`} alt={ALT.t15} fill sizes="(max-width: 900px) 50vw, 22vw" unoptimized />
            </div>
            <div className="vd-ph vd-ph-c">
              <Image src={`${IMG}/t19.webp`} alt={ALT.t19} fill sizes="(max-width: 900px) 40vw, 18vw" unoptimized />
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

      {/* Faculty and teachers */}
      <section id="faculty" className="vd-sec vd-team">
        <div className="vd-wrap">
          <p className="vd-kicker">Faculty</p>
          <h2 className="vd-h2">Learn from people who lead their fields.</h2>
          <div className="vd-team-grid">
            {team.map((m) => (
              <article key={m.n}>
                <div className="vd-team-photo">
                  <Image src={`${IMG}/${m.img}.webp`} alt={ALT[m.img]} fill sizes="(max-width: 900px) 80vw, 28vw" unoptimized />
                </div>
                <div className="vd-team-text">
                  <h3>{m.n}</h3>
                  <em>{m.r}</em>
                  <p>{m.f}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="vd-team-note">
            More than 1,200 academics teach at Veridane. Every first year class is led by a senior member of staff.
          </p>
        </div>
      </section>

      {/* Research */}
      <section id="research" className="vd-sec vd-research">
        <div className="vd-wrap">
          <p className="vd-kicker vd-kicker-light">Research and innovation</p>
          <h2 className="vd-h2 vd-h2-light">Discovery starts in first year.</h2>
          <div className="vd-res-grid">
            {centres.map((c) => (
              <article key={c.t}>
                <div className="vd-res-photo">
                  <Image src={`${IMG}/${c.img}.webp`} alt={ALT[c.img]} fill sizes="(max-width: 900px) 90vw, 30vw" unoptimized />
                </div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
          <div className="vd-res-nums">
            {researchNums.map((r) => (
              <div key={r.l}>
                <b>{r.n}</b>
                <span>{r.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions */}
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
          <div className="vd-adm-photos">
            {[
              ["t31", "Residence halls"],
              ["t30", "Canteen and cafes"],
              ["t32", "Clubs and societies"],
            ].map(([id, cap]) => (
              <figure key={id}>
                <Image src={`${IMG}/${id}.webp`} alt={ALT[id]} fill sizes="(max-width: 900px) 90vw, 30vw" unoptimized />
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarships: wide rows */}
      <section id="scholarships" className="vd-sec vd-sch">
        <div className="vd-wrap">
          <div className="vd-sch-head">
            <div>
              <p className="vd-kicker">Scholarships</p>
              <h2 className="vd-h2">Talent should never be turned away by a fee.</h2>
            </div>
            <div className="vd-sch-photo">
              <Image src={`${IMG}/t25.webp`} alt={ALT.t25} fill sizes="(max-width: 900px) 90vw, 28vw" unoptimized />
            </div>
          </div>
          <div className="vd-sch-rows">
            {scholarships.map((s) => (
              <article key={s.t}>
                <em>{s.a}</em>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
                <a href="/veridane/apply" aria-label={`Apply for ${s.t}`} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership message */}
      <section className="vd-sec vd-lead">
        <div className="vd-wrap vd-lead-grid">
          <div className="vd-lead-photo">
            <Image src={`${IMG}/t12.webp`} alt={ALT.t12} fill sizes="(max-width: 900px) 80vw, 30vw" unoptimized />
          </div>
          <div>
            <p className="vd-kicker">From the Vice Chancellor</p>
            <blockquote>
              We do not measure ourselves by the size of our campus. We measure ourselves by what our graduates build, mend and
              lead once they leave it.
            </blockquote>
            <p className="vd-lead-sign">
              <strong>Prof. Arjun Menon</strong>
              Vice Chancellor, Veridane University
            </p>
          </div>
        </div>
      </section>

      {/* Campus strip */}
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

      {/* News and events */}
      <section className="vd-sec vd-news">
        <div className="vd-wrap">
          <p className="vd-kicker">News and events</p>
          <h2 className="vd-h2">What is happening on campus.</h2>
          <div className="vd-news-grid">
            {news.map((n) => (
              <article key={n.t}>
                <div className="vd-news-photo">
                  <Image src={`${IMG}/${n.img}.webp`} alt={ALT[n.img]} fill sizes="(max-width: 900px) 90vw, 30vw" unoptimized />
                </div>
                <time>{n.d}</time>
                <em>{n.tag}</em>
                <h3>{n.t}</h3>
                <p>{n.x}</p>
              </article>
            ))}
          </div>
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

      {/* Partners */}
      <section className="vd-partners" aria-label="Partners and accreditation">
        <div className="vd-wrap">
          <p>Recognised by and working with</p>
          <div>
            {partners.map((p) => (
              <span key={p}>{p}</span>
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
