import type { CSSProperties } from "react";
import Image from "next/image";
import { academy, faqs, reviews, steps, ticker, treatments } from "./data";
import { Btn, Float, Stars } from "./ui";
import { Butterfly, Drip, Spatula, WaxDrop, WaxPot, WaxStrip } from "./props";
import { Estimator } from "./estimator";
import { PickBtn } from "./pick";
import { Count } from "@/components/socal-sparkle/counter";

const pos = (o: CSSProperties) => o;

export function Hero() {
  return (
    <section className="bw-hero" id="hero">
      <div className="bw-hero-bg" aria-hidden />
      <div className="bw-hero-fade" aria-hidden />
      <div className="bw-wrap in">
        <div className="copy">
          <p className="bw-badge" data-reveal>
            <i /> Master Waxer. 10+ years licensed esthetician.
          </p>
          <h1 className="bw-h1" data-reveal>
            Smooth.
            <br />
            Glowing.
            <br />
            <em>Unbothered.</em>
          </h1>
          <p className="lede" data-reveal>
            Premium waxing from the waxer with 28 tattoos and a very steady hand. Soft pink wax, calm
            hands and a studio that feels like a treat.
          </p>
          <div className="cta" data-reveal>
            <Btn label="Book now" href="#book" size="lg" variant="gold" />
            <Btn label="See treatments" href="#treatments" variant="ghost" size="lg" />
          </div>
          <ul className="chips" data-reveal>
            <li><b>73K</b> community</li>
            <li><b>10+</b> years licensed</li>
            <li><b>28</b> tattoos</li>
          </ul>
        </div>
      </div>

      <Float speed={0.2} dur={6} className="soft hide-s" style={pos({ left: "40%", top: "17%" })}><Butterfly size={64} /></Float>
      <Float speed={0.32} dur={7.5} delay={1.1} className="soft hide-s" style={pos({ left: "4%", bottom: "9%" })}><Butterfly size={46} hue="violet" /></Float>
      <Float speed={0.14} dur={8} delay={0.5} className="soft hide-s" style={pos({ left: "30%", bottom: "13%" })}><WaxDrop size={34} /></Float>
      <Float speed={0.26} dur={6.5} delay={2} className="soft tilt-a hide-s" style={pos({ left: "44%", bottom: "26%" })}><WaxStrip size={130} /></Float>
    </section>
  );
}

export function Marquee() {
  const row = [...ticker, ...ticker];
  return (
    <div className="bw-marq" aria-label="Treatments and services">
      <div className="track">
        {row.map((t, i) => (
          <span key={i}>{t}<i /></span>
        ))}
        {row.map((t, i) => (
          <span key={`b${i}`} aria-hidden>{t}<i /></span>
        ))}
      </div>
    </div>
  );
}

export function Treatments() {
  return (
    <section className="bw-sec dark" id="treatments">
      <Drip seed={5} />
      <div className="bw-wrap">
        <div className="bw-head2">
          <p className="bw-eyebrow">The menu</p>
          <h2 className="bw-h2" data-reveal>
            Pick your <em>spot.</em>
          </h2>
          <p className="sub" data-reveal>
            Four signature treatments, all done with soft pink wax and a technique built on ten years of
            practice.
          </p>
        </div>
        <div className="bw-cards">
          {treatments.map((t, i) => (
            <article key={t.title} className="bw-card bw-tilt" data-reveal style={{ "--d": `${i * 90}ms` } as CSSProperties}>
              <div className="ph">
                <Image src={t.img} alt={t.alt} width={1245} height={1407} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 24vw" />
                <span className="from">from {t.from}</span>
              </div>
              <div className="body">
                <h3>{t.title}</h3>
                <p>{t.line}</p>
                <div className="row">
                  <span className="time">{t.time}</span>
                  <PickBtn id={t.id} label="Add to my wax" />
                </div>
              </div>
              <span className="glare" aria-hidden />
            </article>
          ))}
        </div>
        <p className="also" data-reveal>
          Also available: <b>Bikini line</b> · <b>Brows and lip</b> · <b>Combos</b>
        </p>
      </div>
      <Float speed={0.18} dur={8} className="soft" style={pos({ right: "2%", top: "12%" })}><Butterfly size={70} /></Float>
    </section>
  );
}

export function How() {
  return (
    <section className="bw-sec plum" id="how">
      <div className="bw-wrap">
        <div className="bw-head2 center">
          <p className="bw-eyebrow">The Wax Bar way</p>
          <h2 className="bw-h2" data-reveal>
            Four steps to <em>glow.</em>
          </h2>
        </div>
        <ol className="bw-steps">
          {steps.map((s, i) => (
            <li key={s.n} data-reveal style={{ "--d": `${i * 100}ms` } as CSSProperties}>
              <span className="n">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
      <Float speed={0.2} dur={7} className="hide-s" style={pos({ left: "-1%", bottom: "6%" })}><WaxPot size={170} /></Float>
      <Float speed={0.3} dur={6} delay={1} className="hide-s tilt-b" style={pos({ right: "3%", top: "10%" })}><Spatula size={220} /></Float>
    </section>
  );
}

export function Price() {
  return (
    <section className="bw-sec cream" id="price">
      <div className="bw-wrap">
        <div className="bw-head2">
          <p className="bw-eyebrow dark">Price builder</p>
          <h2 className="bw-h2 ink" data-reveal>
            Build your <em>wax.</em>
          </h2>
          <p className="sub ink" data-reveal>
            Tap what you want and see your price and time instantly. Pick three or more and the combo saving
            applies on its own.
          </p>
        </div>
        <div data-reveal>
          <Estimator />
        </div>
      </div>
      <Float speed={0.22} dur={7} className="soft tilt-a" style={pos({ right: "1%", bottom: "5%" })}><WaxStrip size={190} /></Float>
      <Float speed={0.15} dur={8} className="soft" style={pos({ left: "1%", top: "9%" })}><Butterfly size={60} hue="violet" /></Float>
    </section>
  );
}

const gallery = [
  { src: "/images/brias-wax-bar/p5-props.jpg", alt: "Pink wax, strips and tools laid out on a table", w: 1245, h: 1401, cap: "The kit" },
  { src: "/images/brias-wax-bar/p6-macro.jpg", alt: "Close up of glossy pink wax dripping", w: 1239, h: 1401, cap: "The wax" },
  { src: "/images/brias-wax-bar/p8-room.jpg", alt: "The glowing neon treatment room", w: 1248, h: 1401, cap: "The room" },
  { src: "/images/brias-wax-bar/p3-arms.jpg", alt: "Smooth glowing arms", w: 1239, h: 1407, cap: "The glow" },
];

export function Gallery() {
  return (
    <section className="bw-sec dark" id="inside">
      <div className="bw-wrap">
        <div className="bw-head2">
          <p className="bw-eyebrow">Inside the Wax Bar</p>
          <h2 className="bw-h2" data-reveal>
            Neon. Pink. <em>Butterflies.</em>
          </h2>
        </div>
        <div className="bw-gal">
          {gallery.map((g, i) => (
            <figure key={g.src} data-reveal style={{ "--d": `${i * 100}ms` } as CSSProperties}>
              <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(max-width: 760px) 46vw, 24vw" />
              <figcaption>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section className="bw-sec plum" id="story">
      <div className="bw-wrap bw-story">
        <div className="pic" data-reveal>
          <div className="frame">
            <Image src="/images/brias-wax-bar/p7-portrait.jpg" alt="Bria, master waxer" width={1239} height={1401} sizes="(max-width: 900px) 90vw, 40vw" />
          </div>
          <Float speed={0.12} dur={6} className="soft" style={pos({ right: "-6%", top: "-5%" })}><Butterfly size={84} /></Float>
        </div>
        <div className="txt">
          <p className="bw-eyebrow">Meet Bria</p>
          <h2 className="bw-h2" data-reveal>
            The waxer with the <em>28 tattoos.</em>
          </h2>
          <p className="sub" data-reveal>
            Bria is a master waxer, beauty educator and licensed esthetician with more than ten years behind
            the wax pot. She built a 73K community by being real, being skilled and making every client feel
            completely at ease.
          </p>
          <ul className="creds" data-reveal>
            <li>Master Waxer</li>
            <li>Beauty Educator</li>
            <li>10+ years licensed esthetician</li>
            <li>Trainer and content coach</li>
          </ul>
          <div className="nums" data-reveal>
            <div><b><Count to={73} suffix="K" /></b><span>community</span></div>
            <div><b><Count to={10} suffix="+" /></b><span>years licensed</span></div>
            <div><b><Count to={28} /></b><span>tattoos</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Academy() {
  return (
    <section className="bw-sec dark" id="academy">
      <div className="bw-wrap">
        <div className="bw-head2">
          <p className="bw-eyebrow">The Academy</p>
          <h2 className="bw-h2" data-reveal>
            Learn from the <em>master.</em>
          </h2>
          <p className="sub" data-reveal>
            Beyond the studio, Bria teaches. Trainings, coaching and guides for people who want to wax like
            her and grow like her.
          </p>
        </div>
        <div className="bw-acad">
          {academy.map((a, i) => (
            <article key={a.t} className="bw-tilt" data-reveal style={{ "--d": `${i * 100}ms` } as CSSProperties}>
              <span className="tag">{a.tag}</span>
              <h3>{a.t}</h3>
              <p>{a.d}</p>
              <Btn label="Enquire" href="#book" size="sm" variant="ghost" />
              <span className="glare" aria-hidden />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="bw-sec plum" id="reviews">
      <div className="bw-wrap">
        <div className="bw-head2 center">
          <p className="bw-eyebrow">Kind words</p>
          <h2 className="bw-h2" data-reveal>
            Smooth <em>reviews.</em>
          </h2>
        </div>
        <div className="bw-revs">
          {reviews.map((r, i) => (
            <blockquote key={r.n} data-reveal style={{ "--d": `${i * 100}ms` } as CSSProperties}>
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
    <section className="bw-sec dark" id="faq">
      <div className="bw-wrap narrow">
        <div className="bw-head2 center">
          <p className="bw-eyebrow">Good to know</p>
          <h2 className="bw-h2" data-reveal>
            Questions, <em>answered.</em>
          </h2>
        </div>
        <div className="bw-faq" data-reveal>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<i aria-hidden /></summary>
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
    <section className="bw-final" id="book">
      <div className="bw-wrap">
        <p className="bw-eyebrow light">Ready when you are</p>
        <h2 className="bw-h2 big" data-reveal>
          Your glow-up is <em>one wax away.</em>
        </h2>
        <p className="sub light" data-reveal>
          Book a treatment, ask about a training or just say hello. Bria replies personally.
        </p>
        <div className="cta" data-reveal>
          <Btn label="Book your wax" href="#book" size="lg" variant="gold" />
          <Btn label="Ask about training" href="#academy" size="lg" variant="light" />
        </div>
        <p className="fine">Preview: booking connects to Bria&apos;s calendar and messages once approved.</p>
      </div>
      <Float speed={0.2} dur={6} className="soft" style={pos({ left: "6%", top: "18%" })}><Butterfly size={80} /></Float>
      <Float speed={0.3} dur={7} delay={1.2} className="soft" style={pos({ right: "8%", top: "12%" })}><Butterfly size={58} hue="violet" /></Float>
      <Float speed={0.16} dur={8} className="soft" style={pos({ right: "14%", bottom: "14%" })}><WaxDrop size={44} /></Float>
    </section>
  );
}

export function Foot() {
  return (
    <footer className="bw-foot">
      <div className="bw-wrap">
        <p className="logo">Bria&apos;s <b>Wax Bar</b></p>
        <p>Master waxing and beauty education.</p>
        <p className="small">Private website preview prepared by BizBuzz. Prices and reviews shown are samples.</p>
      </div>
    </footer>
  );
}
