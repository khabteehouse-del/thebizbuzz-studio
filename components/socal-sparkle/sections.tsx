import type { CSSProperties } from "react";
import Image from "next/image";
import { areas, brand, faqs, reviews, services, sizes, steps, trust } from "./data";
import { Bubble, Btn, Float, Stars, Suds } from "./ui";
import { Bucket, ChatPhone, Duster, HouseSparkle, Mop, PriceTag, SprayBottle } from "./props";
import { Estimator } from "./estimator";
import { PickBtn } from "./pick";
import { Count } from "./counter";

const sms = `sms:${brand.smsNumber}?&body=${encodeURIComponent("Hi SoCal Sparkle, I would like a cleaning quote.")}`;
const pos = (o: CSSProperties) => o;

export function Hero() {
  return (
    <section className="sc-hero" id="hero">
      <div className="sc-hero-bg" aria-hidden />
      <div className="sc-hero-fade" aria-hidden />
      <div className="sc-wrap in">
        <div className="copy">
          <p className="sc-badge" data-reveal>
            <i /> Family owned in Los Angeles since {brand.since}
          </p>
          <h1 className="sc-h1" data-reveal>
            Clean homes.
            <br />
            Fair prices.
            <br />
            <span className="hl">No surprises.</span>
          </h1>
          <p className="lede" data-reveal>
            Premium home cleaning across Los Angeles. Licensed, bonded and insured, with flat prices
            you can see before you book.
          </p>
          <div className="cta" data-reveal>
            <Btn label="Get my price" href="#estimate" size="lg" />
            <Btn label="Text us now" href={sms} variant="ghost" size="lg" />
          </div>
          <ul className="chips" data-reveal>
            <li><b>500+</b> families served</li>
            <li><b>1 hour</b> reply time</li>
            <li><b>100%</b> insured and bonded</li>
          </ul>
        </div>
      </div>

      <Float speed={0.22} dur={6} className="soft" style={pos({ left: "2%", top: "24%" })}><Bubble size={84} /></Float>
      <Float speed={0.3} dur={7} delay={1.2} className="soft" style={pos({ left: "33%", top: "14%" })}><Bubble size={44} /></Float>
      <Float speed={0.12} dur={8} delay={.4} className="soft" style={pos({ left: "27%", bottom: "18%" })}><Bubble size={30} /></Float>
      <Float speed={0.26} dur={6.5} delay={2} className="soft" style={pos({ left: "7%", bottom: "9%" })}><Bubble size={62} /></Float>
      <Float speed={0.18} dur={7.5} delay={.8} className="soft" style={pos({ left: "40%", bottom: "30%" })}><Bubble size={22} /></Float>
    </section>
  );
}

export function Marquee() {
  return (
    <ul className="sc-checks" aria-label="Why clients trust SoCal Sparkle">
      {trust.map((t, i) => (
        <li key={t} style={{ "--i": i } as CSSProperties}>
          <svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M7.5 12.5l3 3 6-7" /></svg>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Services() {
  return (
    <section className="sc-sec" id="services">
      <div className="sc-wrap">
        <div className="sc-head2">
          <p className="sc-eyebrow" data-reveal>Our services</p>
          <h2 className="sc-h2" data-reveal>
            Every clean, <span className="hl">done properly.</span>
          </h2>
          <p className="sub" data-reveal>
            Four clear services, one standard: your home looks and smells like new when we leave.
          </p>
        </div>
        <div className="sc-svc">
          {services.map((s, i) => (
            <article
              key={s.id}
              className={`sc-card sc-tilt${s.badge ? " pop" : ""}`}
              data-reveal
              style={{ ["--d" as string]: `${i * 80}ms` } as CSSProperties}
            >
              {s.badge && <span className="ribbon">{s.badge}</span>}
              <p className="tag">{s.tag}</p>
              <h3>{s.name}</h3>
              <p className="bl">{s.blurb}</p>
              <p className="from">
                <span>from</span> <b>${s.prices[0]}</b>
              </p>
              <ul>
                {s.list.map((x) => (
                  <li key={x}>
                    <svg viewBox="0 0 16 16" aria-hidden><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {x}
                  </li>
                ))}
              </ul>
              <PickBtn id={s.id} label="Price this" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Estimate() {
  return (
    <section className="sc-sec sc-estsec" id="estimate">
      <Suds tone="aqua" flip />
      <Float speed={0.14} dur={9} className="e-bucket" style={pos({ left: "2%", top: "18%" })}><Bucket id="eb" /></Float>
      <Float speed={0.2} dur={7} className="e-mop" style={pos({ right: "1.5%", top: "12%" })}><Mop id="em" /></Float>
      <Float speed={0.3} dur={6} style={pos({ right: "12%", top: "6%" })}><Bubble size={54} /></Float>
      <Float speed={0.24} dur={8} delay={1} style={pos({ left: "9%", bottom: "8%" })}><Bubble size={70} /></Float>
      <div className="sc-wrap">
        <div className="sc-head2 center">
          <p className="sc-eyebrow light" data-reveal>Instant price estimator</p>
          <h2 className="sc-h2 light" data-reveal>
            See your price in <span className="hl">10 seconds.</span>
          </h2>
          <p className="sub light" data-reveal>
            Pick a service and your home size. Flat pricing, no surprises, and one tap to text it to us.
          </p>
        </div>
        <div data-reveal className="pop">
          <Estimator />
        </div>
      </div>
    </section>
  );
}

export function Host() {
  return (
    <section className="sc-host">
      <div className="sc-wrap in">
        <div className="txt">
          <p className="sc-eyebrow light" data-reveal>For Airbnb and short-term hosts</p>
          <h2 className="sc-h2 light" data-reveal>
            Five-star reviews start with <span className="hl">a spotless turnover.</span>
          </h2>
          <p className="sub light" data-reveal>
            Same-day resets, fresh linens, hotel-made beds and a photo after every visit. From{" "}
            <b>${services[3].prices[0]}</b> a turnover.
          </p>
          <div data-reveal>
            <Btn label="Price a turnover" href="#estimate" variant="light" size="lg" />
          </div>
        </div>
        <div className="art" aria-hidden>
          <Float speed={0.12} dur={8} className="a-duster" style={pos({ left: "6%", top: "-6%" })}><Duster id="hd" /></Float>
          <Float speed={0.2} dur={7} delay={1} style={pos({ right: "8%", top: "10%" })}><Bubble size={86} /></Float>
          <Float speed={0.26} dur={6} style={pos({ left: "46%", top: "58%" })}><Bubble size={44} /></Float>
          <div className="stat-card sc-tilt">
            <b>$85</b>
            <span>studio turnover</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function How() {
  return (
    <section className="sc-sec" id="how">
      <div className="sc-wrap">
        <div className="sc-head2">
          <p className="sc-eyebrow" data-reveal>How it works</p>
          <h2 className="sc-h2" data-reveal>
            Booked in <span className="hl">three easy steps.</span>
          </h2>
        </div>
        <ol className="sc-steps">
          {steps.map((s, i) => (
            <li key={s.n} data-reveal style={{ ["--d" as string]: `${i * 90}ms` } as CSSProperties}>
              <span className="art" aria-hidden>{[<ChatPhone id="s1" key="a" />, <PriceTag id="s2" key="b" />, <HouseSparkle id="s3" key="c" />][i]}</span>
              <span className="num">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Stats() {
  const items = [
    { to: 500, suf: "+", l: "Families served" },
    { to: 2019, suf: "", l: "Family owned since" },
    { to: 1, suf: " hr", l: "Typical reply time" },
    { to: 100, suf: "%", l: "Licensed, bonded, insured" },
  ];
  return (
    <section className="sc-stats">
      <div className="sc-wrap in">
        {items.map((x) => (
          <div key={x.l} data-reveal>
            <b><Count to={x.to} suffix={x.suf} /></b>
            <span>{x.l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="sc-sec sc-rev" id="reviews">
      <Float speed={0.14} dur={8} className="r-duster" style={pos({ right: "3%", top: "6%" })}><Duster id="rd" /></Float>
      <div className="sc-wrap">
        <div className="sc-head2">
          <p className="sc-eyebrow" data-reveal>Loved across LA</p>
          <h2 className="sc-h2" data-reveal>
            Homes we&apos;ve <span className="hl">made sparkle.</span>
          </h2>
        </div>
        <figure className="sc-ba" data-reveal>
          <Image
            src="/images/socal-sparkle/before-after.jpg"
            alt="The same living room and kitchen before and after a SoCal Sparkle clean"
            width={3344}
            height={1882}
            sizes="(max-width: 1240px) 100vw, 1240px"
          />
          <span className="t b">Before</span>
          <span className="t a">After</span>
          <figcaption>Same home. One visit.</figcaption>
        </figure>
        <div className="sc-quotes">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className="sc-card sc-tilt"
              data-reveal
              style={{ ["--d" as string]: `${i * 80}ms` } as CSSProperties}
            >
              <Stars />
              <blockquote>{r.text}</blockquote>
              <figcaption>
                <span className="av">{r.name[0]}</span>
                <b>{r.name}</b>
                <i>{r.place}</i>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section className="sc-areas">
      <div className="sc-wrap in">
        <div>
          <p className="sc-eyebrow" data-reveal>Where we clean</p>
          <h2 className="sc-h2" data-reveal>
            All of Los Angeles <span className="hl">and beyond.</span>
          </h2>
        </div>
        <ul data-reveal>
          {areas.map((a) => (
            <li key={a}>{a}</li>
          ))}
          <li className="more">+ surrounding SoCal</li>
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sc-sec sc-faq" id="faq">
      <div className="sc-wrap in">
        <div className="sc-head2">
          <p className="sc-eyebrow" data-reveal>Good to know</p>
          <h2 className="sc-h2" data-reveal>
            Questions, <span className="hl">answered.</span>
          </h2>
          <p className="sub" data-reveal>
            Still unsure? Text us on {brand.phone}. A real person replies within the hour.
          </p>
        </div>
        <div className="list" data-reveal>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <i aria-hidden />
              </summary>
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
    <section className="sc-final" id="book">
      <Float speed={0.2} dur={8} className="f-spray" style={pos({ left: "4%", bottom: "-4%" })}><SprayBottle id="fs" /></Float>
      <Float speed={0.12} dur={9} delay={1} className="f-bucket" style={pos({ right: "4%", bottom: "-2%" })}><Bucket id="fb" /></Float>
      <Float speed={0.28} dur={6} style={pos({ left: "24%", top: "14%" })}><Bubble size={64} /></Float>
      <Float speed={0.22} dur={7} delay={1} style={pos({ right: "24%", top: "20%" })}><Bubble size={90} /></Float>
      <Float speed={0.34} dur={6.5} delay={.5} style={pos({ right: "36%", bottom: "16%" })}><Bubble size={34} /></Float>
      <div className="sc-wrap in">
        <p className="sc-eyebrow light" data-reveal>Ready when you are</p>
        <h2 className="sc-h2 light big" data-reveal>
          Your sparkling clean home is <span className="hl">one text away.</span>
        </h2>
        <p className="sub light" data-reveal>
          Text {brand.phone} with your home size. We reply within the hour with a time that works.
        </p>
        <div className="cta" data-reveal>
          <Btn label="Text us now" href={sms} variant="gold" size="lg" />
          <Btn label={`Call ${brand.phone}`} href={brand.phoneHref} variant="light" size="lg" />
        </div>
        <p className="mini">
          {sizes.length} home sizes · 4 services · flat prices · licensed, bonded and insured
        </p>
      </div>
    </section>
  );
}

export function Foot() {
  return (
    <footer className="sc-foot">
      <div className="sc-wrap in">
        <div>
          <p className="fl">SoCal <b>Sparkle</b></p>
          <p>Family-owned premium home cleaning in Los Angeles and surrounding SoCal.</p>
        </div>
        <div>
          <p className="ft">Contact</p>
          <a href={sms}>Text {brand.phone}</a>
          <a href={brand.phoneHref}>Call {brand.phone}</a>
          <a href={brand.instaHref}>{brand.insta}</a>
        </div>
        <div>
          <p className="ft">Peace of mind</p>
          <span>Licensed, bonded and insured</span>
          <span>We reply within the hour</span>
          <span>Flat, upfront pricing</span>
        </div>
      </div>
      <p className="legal">© SoCal Sparkle Cleaning. Website concept prepared privately for review.</p>
    </footer>
  );
}
