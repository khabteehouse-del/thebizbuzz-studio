import type { Metadata } from "next";
import { Banner, Go, Eyebrow } from "@/components/solara/ui";
import { IMG } from "@/components/solara/data";

export const metadata: Metadata = { title: "The Island" };

const facts = [
  { n: "12", l: "Hectares of island" },
  { n: "38", l: "Villas and residences" },
  { n: "45", l: "Minutes by seaplane" },
  { n: "1", l: "House reef" },
];

const journey = [
  { t: "Velana International Airport", n: "Our team meets you at arrivals and takes you to the seaplane lounge." },
  { t: "Seaplane over the atolls", n: "Forty-five minutes of reefs and sandbanks seen from above." },
  { t: "The SOLARA jetty", n: "Cold towels, a coconut and a host who already knows your name." },
];

export default function Island() {
  return (
    <>
      <Banner
        src={`${IMG}/island-aerial.webp`}
        alt="Aerial view of the private island with overwater villas at sunset"
        eyebrow="The island"
        title={
          <>
            A ring of sand
            <br />
            in <em>a sapphire sea.</em>
          </>
        }
      >
        <p>SOLARA sits alone on its own lagoon in the North Malé Atoll. No neighbours, no crowds, no hurry.</p>
      </Banner>

      <section className="sl-sec sl-statement">
        <div className="sl-wrap">
          <p className="big" data-reveal>
            We built with what the island gave us: coral limestone for the walls, reclaimed teak for the decks and
            thatch woven by hand. Not one palm was cut down to make room for a villa.
          </p>
        </div>
      </section>

      <section className="sl-sec tint">
        <div className="sl-wrap">
          <div className="sl-facts">
            {facts.map((f) => (
              <div key={f.l} data-reveal>
                <b>{f.n}</b>
                <span>{f.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-sec">
        <div className="sl-wrap">
          <div className="sl-head2">
            <div data-reveal>
              <Eyebrow>Getting here</Eyebrow>
              <h2 className="sl-h2">
                The journey is
                <br />
                <em>part of the stay.</em>
              </h2>
            </div>
            <Go href="#enquire">Plan your arrival</Go>
          </div>
          <div className="sl-list">
            {journey.map((j, i) => (
              <div key={j.t} className="it step" data-reveal>
                <span className="t">{String(i + 1).padStart(2, "0")}</span>
                <h3>{j.t}</h3>
                <p>{j.n}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
