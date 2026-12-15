import type { CSSProperties } from "react";
import Image from "next/image";
import { Rise, Hour, Frame, Square } from "@/components/solara/ui";
import { BASE, IMG, nav, restaurants } from "@/components/solara/data";

/* Jetty lanterns in the sunrise photo: x, y (in the 1672 x 941 image), glow size, order along the path. */
const LAMPS: [number, number, number, number][] = [
  [1190, 826, 90, 0],
  [1528, 590, 72, 0],
  [1134, 566, 58, 1],
  [1372, 475, 48, 1],
  [1098, 472, 46, 2],
  [1183, 381, 32, 2],
  [1072, 416, 38, 3],
  [1049, 376, 32, 4],
  [1027, 350, 26, 5],
  [965, 328, 20, 6],
  [921, 322, 18, 7],
];

const day = [
  { line: "A seaplane over the atolls and a jetty into the lagoon.", img: "island-aerial" },
  { line: "Wake up with the ocean through a wall of glass.", img: "villa-daybed" },
  { line: "The house reef, sandbanks and a gym that faces the lagoon.", img: "snorkel" },
  { line: "Still water and warm stone, from noon until the stars.", img: "pool-infinity" },
  { line: "Treatments that begin as the light turns gold.", img: "spa-massage" },
  { line: "Candles, sand and three kitchens under the night sky.", img: "dining-hero" },
];

const promise = [
  { n: "38", l: "Villas on the island, and never more" },
  { n: "45′", l: "By seaplane, met at the airport by our team" },
  { n: "1:1", l: "An island host for every villa, from first message" },
  { n: "0", l: "Neighbours looking onto your deck" },
];

export default function SolaraHome() {
  return (
    <>
      {/* 06:00 Dawn */}
      <section className="sl-dawn" data-hour="06:00">
        <div className="win">
          <Image
            unoptimized
            src={`${IMG}/hero-dawn.webp`}
            alt="A couple walking a lantern-lit jetty toward overwater villas at sunrise, a seaplane resting on the lagoon"
            fill
            priority
            sizes="100vw"
            className="hero"
          />
          <div className="lamps" aria-hidden>
            {LAMPS.map(([x, y, size, step], i) => (
              <i
                key={i}
                style={{ left: `${(x / 1672) * 100}%`, top: `${(y / 941) * 100}%`, "--s": size / 1672, animationDelay: `${step * 0.42}s` } as CSSProperties}
              />
            ))}
          </div>
        </div>
        <div className="copy">
          <div>
            <p className="sl-eyebrow">06:00 · North Malé Atoll, Maldives</p>
            <h1 aria-label="One island. One perfect day.">
              <span className="w" style={{ "--i": 0 } as CSSProperties}>One</span>{" "}
              <span className="w" style={{ "--i": 1 } as CSSProperties}>island.</span>
              <br />
              <span className="w" style={{ "--i": 2 } as CSSProperties}>One</span>{" "}
              <em className="w" style={{ "--i": 3 } as CSSProperties}>perfect</em>{" "}
              <span className="w" style={{ "--i": 4 } as CSSProperties}>day.</span>
            </h1>
          </div>
          <div className="side">
            <p>Scroll, and the island moves through a day: dawn, the reef at noon, gold over the spa, candles at night.</p>
            <div className="acts">
              <Rise href="#enquire" tone="gold">Reserve your villa</Rise>
              <Rise href="#morning" tone="light">Begin the day</Rise>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-sec sl-say">
        <div className="sl-wrap">
          <p className="big" data-reveal>
            Thirty-eight villas on a ring of white sand, built from coral limestone and teak. Nothing on the horizon
            but <em>the next sunrise.</em>
          </p>
        </div>
      </section>

      <section className="sl-sec" style={{ paddingTop: 0 }}>
        <div className="sl-wrap">
          <p className="sl-eyebrow" style={{ marginBottom: 26 }} data-reveal>Your day, hour by hour</p>
          <div className="sl-tt" data-reveal>
            {nav.map((n, i) => (
              <a key={n.href} href={n.href}>
                <span className="h">{n.hour}</span>
                <span className="n">{n.label}</span>
                <span className="d">{day[i].line}</span>
                <span className="ar" aria-hidden>
                  <svg viewBox="0 0 14 14" fill="none"><path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
                </span>
                <span className="th" aria-hidden>
                  <Image unoptimized src={`${IMG}/${day[i].img}.webp`} alt="" fill sizes="220px" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 08:00 Morning: villas */}
      <section className="sl-sec" id="morning">
        <div className="sl-wrap">
          <Hour time="08:00" label="Morning · Villas" />
          <div className="sl-collage">
            <Square className="a" src={`${IMG}/villa-bedroom.webp`} alt="Villa bedroom opening onto a private pool and the ocean" cap="Beach Residence" drift={-30} />
            <Square className="b" src={`${IMG}/villa-daybed.webp`} alt="Poolside daybed facing a line of overwater villas" cap="Overwater Villa" drift={40} />
            <Square className="c" src={`${IMG}/villa-bath.webp`} alt="Stone bathroom with a freestanding tub and ocean view" cap="Island Retreat" drift={-20} />
            <div className="card sl-glass" data-reveal>
              <h2>
                Wake up
                <br />
                <em>over the water.</em>
              </h2>
              <p className="sl-lead">
                Every villa has its own pool, a deck over the lagoon and glass walls that slide away. Breakfast
                arrives by boat if you ask.
              </p>
              <Rise href={`${BASE}/villas`}>See the four villas</Rise>
            </div>
          </div>
        </div>
      </section>

      {/* 10:30 Midday: the reef */}
      <section data-hour="10:30">
        <Frame src={`${IMG}/snorkel.webp`} alt="A couple snorkelling over coral and tropical fish beside the beach" pos="50% 60%">
          <p className="sl-eyebrow">10:30 · Midday on the reef</p>
          <h2>
            The reef starts
            <br />
            <em>at your feet.</em>
          </h2>
          <p>Thirty metres from the sand: turtles, reef sharks and more fish than you can name.</p>
          <Rise href={`${BASE}/experiences`} tone="light">Island experiences</Rise>
        </Frame>
      </section>

      {/* 14:00 Afternoon: pools, typography first */}
      <section className="sl-sec sl-type">
        <div className="sl-wrap">
          <div className="center" data-reveal>
            <Hour time="14:00" label="Afternoon · Pools" />
            <h2>
              Still water,
              <br />
              <em>warm stone.</em>
            </h2>
            <p className="sl-lead">A forty-metre infinity pool that pours into the ocean, and a shallow lounge pool for the hottest hours.</p>
          </div>
          <div className="sl-duo" style={{ marginTop: 70 }}>
            <Square src={`${IMG}/pool-infinity.webp`} alt="The main infinity pool framed by palms" cap="Infinity pool" drift={-25} />
            <Square src={`${IMG}/pool-lounge.webp`} alt="A shallow lounge pool with in-water loungers" cap="Lounge pool" drift={35} />
          </div>
          <div className="center" style={{ marginTop: 50 }}>
            <Rise href={`${BASE}/pools`}>Pools and jacuzzis</Rise>
          </div>
        </div>
      </section>

      {/* 17:30 Golden hour: spa */}
      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-pair">
            <div className="stack">
              <Square big src={`${IMG}/spa-massage.webp`} alt="A guest receiving a massage in an overwater pavilion at sunset" drift={-20} />
              <Square className="over" src={`${IMG}/spa-shower.webp`} alt="A rain shower in a candlelit stone hydrotherapy room" drift={30} />
            </div>
            <div className="txt" data-reveal>
              <Hour time="17:30" label="Golden hour · Spa" />
              <h2 className="sl-h2">
                Treatments that
                <br />
                move with <em>the tide.</em>
              </h2>
              <p className="sl-lead">Six pavilions over the lagoon. The doors fold back, the light turns gold and the sea takes over.</p>
              <Rise href={`${BASE}/spa`}>Visit the spa</Rise>
            </div>
          </div>
        </div>
      </section>

      {/* 18:45 Sunset */}
      <section data-hour="18:45">
        <Frame src={`${IMG}/sunset.webp`} phone={`${IMG}/hero-phone.webp`} alt="A couple on a daybed by the infinity pool as the sun sets over the ocean" pos="50% 50%" side="right" tall>
          <p className="sl-eyebrow">18:45 · Sunset</p>
          <h2>
            The hour the whole
            <br />
            island <em>waits for.</em>
          </h2>
        </Frame>
      </section>

      {/* 20:00 Night: dining, dark editorial */}
      <section className="sl-sec sl-type night">
        <div className="sl-wrap">
          <div className="center" data-reveal>
            <Hour time="20:00" label="Night · Dining" />
            <h2>
              Dinner when
              <br />
              <em>the sky turns blue.</em>
            </h2>
          </div>
          <div className="sl-pano" data-reveal>
            <div className="ph" data-par="-30">
              <Image unoptimized src={`${IMG}/dining-hero.webp`} alt="A couple dining by candlelight on a beach terrace at blue hour" fill sizes="(max-width: 760px) 100vw, 1200px" />
            </div>
          </div>
          <div className="sl-three">
            {restaurants.map((r) => (
              <div key={r.name} data-reveal>
                <span className="k">{r.kind}</span>
                <h3>{r.name}</h3>
                <p>{r.note}</p>
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: 50 }}>
            <Rise href={`${BASE}/dining`} tone="light">Dining at SOLARA</Rise>
          </div>
        </div>
      </section>

      {/* 21:00 Promise */}
      <section className="sl-sec sl-promise">
        <div className="sl-wrap">
          <Hour time="21:00" label="Night · The SOLARA promise" />
          <div className="grid">
            {promise.map((x) => (
              <div key={x.l} data-reveal>
                <b>{x.n}</b>
                <span>{x.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
